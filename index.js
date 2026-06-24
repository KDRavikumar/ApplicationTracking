const JoiBase = require("joi");
const joi = JoiBase.extend((joi) => ({
  type: "string",
  base: joi.string(),
  messages: {
    "string.max": "{{#label}} should be less than or equal to 100",
    "string.invalid": "{{#label}} should be a number",
    "string.nonNegative": "{{#label}} should not be negative",
  },
  rules: {
    maxNum: {
      validate(value, helpers, args, options) {
        const num = Number(value);
        if (isNaN(num)) {
          return helpers.error("string.invalid");
        }
        if (num > 100) {
          return helpers.error("string.max", { limit: 100 });
        }
        if (num < 0) {
          return helpers.error("string.nonNegative");
        }
        return value;
      },
    },
  },
}));
module.exports.studentSchema = joi.object({
  fullName: joi.string().required(),
  fatherName: joi.string().required(),
  dob: joi.string().isoDate().required(),
  email: joi.string().email().required(),
  gender: joi.string().valid("male", "female", "others").required(),
  category: joi.string().valid("sc", "st", "obc", "ews", "general").required(),
  disability: joi.string().valid("yes", "no").required(),
  mobile: joi.string().length(10).required(),
  alternateMobileNo: joi.string().length(10).required(),
  correspondenceAddress: joi.string().required(),
  permanentAddress: joi.string().required(),
  marks10th: joi.string().maxNum().required(),
  marks12th: joi.string().maxNum().required(),
  percentage: joi.string().maxNum().required(),
  yearAndSem: joi.string().required(),
  branch: joi.string().required(),
  collegename: joi.string().required(),
  college: joi.string().valid("govt", "non-govt", "other").required(),
  duration: joi.string().required(),
  achievements: joi.string(),
  otherQualifications: joi.string(),
  research: joi.string(),
  Domicile: joi.string().valid("Rural", "Urban").required(),
  photoId: joi.string().required(),
});

