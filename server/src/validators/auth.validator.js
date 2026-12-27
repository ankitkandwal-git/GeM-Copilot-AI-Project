
const {z} = require('zod')

const registerSchema = z.object({
    body:z.object({
        full_name:z
        .string()
        .trim()
        .min(3,"Full Name at least 3 Character")
        .max(100,"Full name cannot more than 20 words"),

        email:z
        .string()
        .trim()
        .email("Email is Invalid")
        .toLowerCase(),

        password:z 
        .string()
        .min(8,"password should be more than 8 char")
        .max(20,"password cannot more than 20 char"), 

        phone:z 
        .string()
        .regex(/^[6-9]\d{9}$/, "Invalid phone number")
        .optional(),

        role:z.enum([
            "Admin",
            "Procurement Officer",
            "Vendor",
            "Auditor",
        ])
    })
})

const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .email("Invalid email address"),

    password: z
      .string()
      .min(1, "Password is required"),
  }),
})




const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string().trim().min(1, "Refresh token is required"),
  }),
});

module.exports = {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
};