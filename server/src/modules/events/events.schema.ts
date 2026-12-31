import { z } from "zod";

const kind = z.enum(["upcoming", "past"]);
export const image = z
  .string()
  .max(500)
  .refine((v) => v.startsWith("https://") || /^\/images\/[\w.-]+$/.test(v), "must be an HTTPS URL or /images/ path")
  .nullable();

const fields = {
  title: z.string().trim().min(3).max(150),
  kind,
  label: z.enum(["WORKSHOP", "HACKATHON", "CONTEST", "TRAINING", "TALK", "GATHERING"]),
  date: z.union([z.iso.date(), z.literal("")]),
  dateLabel: z.string().trim().max(60),
  place: z.string().trim().max(120),
  summary: z.string().trim().max(1000),
  image,
  visible: z.boolean(),
};

export const createSchema = z.object({
  ...fields,
  date: fields.date.default(""),
  dateLabel: fields.dateLabel.default(""),
  place: fields.place.default(""),
  summary: fields.summary.default(""),
  image: image.default(null),
  visible: fields.visible.default(true),
});

export const updateSchema = z
  .object(fields)
  .partial()
  .refine((v) => Object.keys(v).length > 0, "send at least one field");

export const publicQuery = z.object({ kind: kind.optional() });
export const adminQuery = publicQuery.extend({
  visible: z.enum(["true", "false"]).optional(),
  q: z.string().trim().max(100).optional(),
});
export const reorderSchema = z.object({ orderedIds: z.array(z.string()).min(1) });
export const importSchema = z.object({
  events: z.array(createSchema.extend({ id: z.string().min(1).max(100) })).min(1).max(100),
});

export type EventInput = z.infer<typeof createSchema>;
export type Content = Omit<EventInput, "visible">;
