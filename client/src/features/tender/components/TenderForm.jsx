import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";

const tenderFormSchema = z
  .object({
    title: z.string().trim().min(3, "Title must be at least 3 characters"),
    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters"),
    department: z
      .string()
      .trim()
      .min(2, "Department must be at least 2 characters"),
    estimated_value: z.coerce
      .number()
      .positive("Estimated value must be greater than 0"),
    bid_start_date: z.string().min(1, "Start date is required"),
    bid_end_date: z.string().min(1, "End date is required"),
  })
  .refine(
    (data) => new Date(data.bid_end_date) > new Date(data.bid_start_date),
    {
      message: "Closing date must be after start date",
      path: ["bid_end_date"],
    }
  );

const toDateInputValue = (val) => {
  if (!val) return "";
  return new Date(val).toISOString().slice(0, 16);
};

const TenderForm = ({
  defaultValues = null,
  onSubmit,
  loading = false,
  submitLabel = "Save Tender",
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tenderFormSchema),
    defaultValues: defaultValues
      ? {
          title: defaultValues.title || "",
          description: defaultValues.description || "",
          department: defaultValues.department || "",
          estimated_value: defaultValues.estimated_value || "",
          bid_start_date: toDateInputValue(defaultValues.bid_start_date),
          bid_end_date: toDateInputValue(defaultValues.bid_end_date),
        }
      : undefined,
  });

  const handleFormSubmit = (values) => {
    onSubmit({
      ...values,
      bid_start_date: new Date(values.bid_start_date).toISOString(),
      bid_end_date: new Date(values.bid_end_date).toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <Input
        label="Tender Title"
        placeholder="Supply of Office Laptops"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          placeholder="Detailed tender scope and requirements..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
          {...register("description")}
        />
        {errors.description && (
          <p className="text-xs font-medium text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Department"
          placeholder="IT Department"
          error={errors.department?.message}
          {...register("department")}
        />
        <Input
          label="Estimated Value (INR)"
          type="number"
          step="0.01"
          placeholder="6500000"
          error={errors.estimated_value?.message}
          {...register("estimated_value")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Bid Start Date"
          type="datetime-local"
          error={errors.bid_start_date?.message}
          {...register("bid_start_date")}
        />
        <Input
          label="Bid Closing Date"
          type="datetime-local"
          error={errors.bid_end_date?.message}
          {...register("bid_end_date")}
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default TenderForm;
