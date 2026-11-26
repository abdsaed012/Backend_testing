import { object, z } from "zod";

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const formatted = result.error.format();

    // console.log("Formatted" ,formatted)
    return res.status(400).json({
      success: false,
      message: "validaton failed",
      errors: Object.keys(formatted).map((field) => ({
        field,
        message: formatted[field]?._errors?.[0] || "Invalid input",
        // message : formatted.field?._errors?.[0] || 'Invalid input'
      })),

      //  message: formatted[field]?._errors?.[0] || 'Invalid input'
    });
  }
  next();
};
