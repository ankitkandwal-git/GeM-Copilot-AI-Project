import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";

const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

const vendorFormSchema = z.object({
  company_name: z.string().trim().min(2, "Company name is required"),
  company_type: z.string().trim().optional(),
  gst_number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(GST_REGEX, "Invalid 15-character GST number"),
  pan_number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(PAN_REGEX, "Invalid PAN format (e.g. ABCDE1234F)"),
  email: z.string().trim().email("Invalid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Invalid 10-digit Indian phone number"),
  website: z.string().trim().optional(),
  address: z.string().trim().min(5, "Address must be at least 5 characters"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  country: z.string().trim().default("India"),
  pincode: z.string().trim().regex(/^[1-9][0-9]{5}$/, "Invalid 6-digit pincode"),
  contact_person: z.string().trim().min(2, "Contact person is required"),
});

const VendorForm = ({
  defaultValues = null,
  onSubmit,
  loading = false,
  submitLabel = "Save Vendor",
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vendorFormSchema),
    defaultValues: defaultValues || { country: "India" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Company Name" error={errors.company_name?.message} {...register("company_name")} />
        <Input label="Company Type" placeholder="Private Limited" error={errors.company_type?.message} {...register("company_type")} />
        <Input label="GST Number" placeholder="27ABCDE1234F1Z5" error={errors.gst_number?.message} {...register("gst_number")} />
        <Input label="PAN Number" placeholder="ABCDE1234F" error={errors.pan_number?.message} {...register("pan_number")} />
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Phone" placeholder="9876543210" error={errors.phone?.message} {...register("phone")} />
        <Input label="Contact Person" error={errors.contact_person?.message} {...register("contact_person")} />
        <Input label="Website (optional)" placeholder="https://example.com" error={errors.website?.message} {...register("website")} />
      </div>

      <Input label="Address" error={errors.address?.message} {...register("address")} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input label="City" error={errors.city?.message} {...register("city")} />
        <Input label="State" error={errors.state?.message} {...register("state")} />
        <Input label="Pincode" placeholder="411001" error={errors.pincode?.message} {...register("pincode")} />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default VendorForm;
