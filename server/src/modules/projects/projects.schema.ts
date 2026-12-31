import { z } from "zod";
import { image } from "../events/events.schema.js";

const division = z.enum(["Development", "Competitive Programming", "Cybersecurity", "AI and Data", "Design and Media"]);

const fields = {
  title: z.string().trim().min(2).max(150),
  division,
  status: z.string().trim().min(1).max(60),
  summary: z.string().trim().max(1000),
  stack: z.array(z.string().trim().min(1).max(40)).max(10),
  href: z.url({ protocol: /^https$/ }).max(500).nullable(),
  linkLabel: z.string().trim().max(60).nullable(),
  featured: z.boolean(),
  image,
  visible: z.boolean(),
};

export const createSchema = z.object({
  ...fields,
  summary: fields.summary.default(""),
  stack: fields.stack.default([]),
  href: fields.href.default(null),
  linkLabel: fields.linkLabel.default(null),
  featured: fields.featured.default(false),
  image: image.default(null),
  visible: fields.visible.default(true),
});

export const updateSchema = z
  .object(fields)
  .partial()
  .refine((v) => Object.keys(v).length > 0, "send at least one field");

export const publicQuery = z.object({ division: division.optional() });
export const adminQuery = publicQuery.extend({
  visible: z.enum(["true", "false"]).optional(),
  q: z.string().trim().max(100).optional(),
});
export const reorderSchema = z.object({ orderedIds: z.array(z.string()).min(1) });
export const importSchema = z.object({
  projects: z.array(createSchema.extend({ id: z.string().min(1).max(100) })).min(1).max(100),
});

export type ProjectInput = z.infer<typeof createSchema>;
export type Content = Omit<ProjectInput, "visible">;
