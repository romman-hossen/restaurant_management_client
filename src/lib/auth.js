import "server-only";
import bcrypt from "bcrypt";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { APIError } from "better-auth/api";
import { betterAuth } from "better-auth/minimal";
import { jwt } from "better-auth/plugins";
import { z } from "zod";

const MAX_BYTES = 72; // bcrypt ignores everything after this

const personName = z
  .string()
  .trim()
  .min(1, "This field is required")
  .max(50, "This name is too long");

const phone = z
  .string()
  .trim()
  .regex(/^(\+?[0-9]{7,15})?$/, "Enter a valid phone number");

// What we keep about a person besides name, email and password. A field with
// "input: false" can never be set from the browser, so nobody can make
// themselves an admin.
const additionalFields = {
  first_name: { type: "string", required: true, validator: { input: personName } },
  last_name: { type: "string", required: true, validator: { input: personName } },
  phone_number: {
    type: "string",
    required: false,
    defaultValue: "",
    validator: { input: phone },
  },
  address: { type: "string", required: false, defaultValue: "", input: false },
  date_of_birth: { type: "string", required: false, defaultValue: "", input: false },
  role: { type: "string", required: false, defaultValue: "user", input: false },
  is_active: { type: "boolean", required: false, defaultValue: true, input: false },
};

function createAuth() {
  const site = new URL(process.env.BETTER_AUTH_URL).origin;
  const client = new MongoClient(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
  const db = client.db();

  // An account that the restaurant turned off cannot log in
  async function refuseTurnedOff(session) {
    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(session.userId) }, { projection: { is_active: 1 } });
    if (user?.is_active === false) {
      throw new APIError("FORBIDDEN", {
        message: "This account is turned off. Please contact the restaurant.",
      });
    }
  }

  return betterAuth({
    appName: "HungryMania",
    baseURL: site,
    secret: process.env.BETTER_AUTH_SECRET,
    database: mongodbAdapter(db, { client }),
    // The restaurant server reads the same collection
    user: { modelName: "users", additionalFields },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: MAX_BYTES,
      password: {
        async hash(password) {
          if (Buffer.byteLength(password) > MAX_BYTES) {
            throw new APIError("BAD_REQUEST", { message: "Password too long" });
          }
          return bcrypt.hash(password, 12);
        },
        verify: ({ hash, password }) => bcrypt.compare(password, hash),
      },
    },
    databaseHooks: { session: { create: { before: refuseTurnedOff } } },
    plugins: [
      // A short login card (JWT) that the restaurant server can check by itself.
      // "sid" lets it see that somebody logged out.
      jwt({
        disableSettingJwtHeader: true,
        jwt: {
          issuer: site,
          audience: site,
          expirationTime: "15m",
          definePayload: ({ session }) => ({ sid: session.id }),
        },
      }),
    ],
  });
}

export const missingEnv = () =>
  ["MONGO_URI", "BETTER_AUTH_SECRET", "BETTER_AUTH_URL"].filter((name) => !process.env[name]);

// Made on the first request, so the website can be built without the settings
let auth;
export const getAuth = () => (auth ??= createAuth());
