const z = require("zod");

const loginSchema = z.object({
   email: z
   .string({ required_error: "Email is required" })
   .trim()
   .email({ message: "Invalid email address" })
   .min(5, { message: "Email must be at least 5 characters" }) // Adjusted minimum length
   .max(255, { message: "Must not be more than 255 characters" }),

   password: z
   .string({ required_error: "Password is required" })
   .trim()
   .min(7, { message: "Password must be at least 7 characters" })
   .max(1024, { message: "Must not be more than 1024 characters" }), // Corrected max length
});

const signupSchema = loginSchema.extend({
    username: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(255, { message: "Must not be more than 255 characters" })
    .regex(/^[a-zA-Z]+$/, { message: "Name must only contain letters" }),

    phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone must be at least 10 characters" })
    .max(20, { message: "Must not be more than 20 characters" })
    .regex(/^\d+$/, { message: "Phone must only contain numbers" }),

    gender: z
    .string({ required_error: "Gender is required" })
    .trim(),

    role: z
    .string({ required_error: "Role is required" })
    .trim(),
});

module.exports = { signupSchema, loginSchema };
