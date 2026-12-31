CREATE TABLE "users" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "password_hash" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT 'officer',
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "users_role_check" CHECK ("role" IN ('admin', 'officer'))
);

CREATE TABLE "sessions" (
  "id" TEXT NOT NULL,
  "user_id" TEXT NOT NULL,
  "token_hash" TEXT NOT NULL,
  "expires_at" TIMESTAMPTZ(3) NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "sessions_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id")
    REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "events" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "label" TEXT NOT NULL,
  "date" DATE,
  "date_label" TEXT NOT NULL,
  "place" TEXT NOT NULL DEFAULT '',
  "summary" TEXT NOT NULL DEFAULT '',
  "image_url" TEXT,
  "visible" BOOLEAN NOT NULL DEFAULT true,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "published_at" TIMESTAMPTZ(3),
  "draft" JSONB,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "events_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "events_kind_check" CHECK ("kind" IN ('upcoming', 'past')),
  CONSTRAINT "events_label_check"
    CHECK ("label" IN ('WORKSHOP', 'HACKATHON', 'CONTEST', 'TRAINING', 'TALK', 'GATHERING'))
);

CREATE TABLE "projects" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "division" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "summary" TEXT NOT NULL DEFAULT '',
  "stack" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "href" TEXT,
  "link_label" TEXT,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "image_url" TEXT,
  "visible" BOOLEAN NOT NULL DEFAULT true,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "published_at" TIMESTAMPTZ(3),
  "draft" JSONB,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "projects_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "projects_division_check"
    CHECK ("division" IN ('Development', 'Competitive Programming', 'Cybersecurity', 'AI and Data', 'Design and Media'))
);

CREATE TABLE "inquiries" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "organization" TEXT NOT NULL,
  "email" TEXT,
  "interest" TEXT NOT NULL,
  "note" TEXT NOT NULL DEFAULT '',
  "status" TEXT NOT NULL DEFAULT 'new',
  "internal_notes" TEXT NOT NULL DEFAULT '',
  "notified_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "inquiries_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "inquiries_status_check" CHECK ("status" IN ('new', 'contacted', 'archived'))
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX "sessions_token_hash_key" ON "sessions"("token_hash");
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");
CREATE INDEX "events_visible_sort_order_idx" ON "events"("visible", "sort_order");
CREATE INDEX "projects_visible_featured_sort_order_idx" ON "projects"("visible", "featured", "sort_order");
CREATE INDEX "inquiries_status_created_at_idx" ON "inquiries"("status", "created_at");
