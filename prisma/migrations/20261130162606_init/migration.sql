-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('male', 'female');

-- CreateEnum
CREATE TYPE "thesaurusRelationType" AS ENUM ('synonym', 'antonym', 'hypernym', 'hyponym', 'partMeronym', 'memberMeronym', 'substanceMeronym', 'partHolonym', 'memberHolonym', 'substanceHolonym', 'troponym', 'causeOf', 'entails', 'seeAlso');

-- CreateEnum
CREATE TYPE "cefrLevel" AS ENUM ('a1', 'a2', 'b1', 'b2', 'c1', 'c2');

-- CreateEnum
CREATE TYPE "learningStatus" AS ENUM ('new', 'learning', 'mastered');

-- CreateTable
CREATE TABLE "Users" (
    "id" SERIAL NOT NULL,
    "username" VARCHAR(64) NOT NULL,
    "first_name" VARCHAR(32) NOT NULL,
    "last_name" VARCHAR(32) NOT NULL,
    "profile_image" VARCHAR(256),
    "gender" "Gender" NOT NULL,
    "birth_date" DATE NOT NULL,
    "password" VARCHAR(128) NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Phone_numbers" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "phone_number" VARCHAR(32) NOT NULL,

    CONSTRAINT "Phone_numbers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Permissions" (
    "id" SERIAL NOT NULL,
    "resource" VARCHAR(32) NOT NULL,
    "action" VARCHAR(32) NOT NULL,
    "description" TEXT,
    "is_teacher_only" BOOLEAN NOT NULL,
    "is_student_only" BOOLEAN NOT NULL,

    CONSTRAINT "Permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roles" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,

    CONSTRAINT "Roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RolePermissions" (
    "role_id" INTEGER NOT NULL,
    "permission_id" INTEGER NOT NULL,

    CONSTRAINT "RolePermissions_pkey" PRIMARY KEY ("role_id","permission_id")
);

-- CreateTable
CREATE TABLE "UserPermissions" (
    "user_id" INTEGER NOT NULL,
    "permission_id" INTEGER NOT NULL,
    "is_allowed" BOOLEAN NOT NULL,

    CONSTRAINT "UserPermissions_pkey" PRIMARY KEY ("user_id","permission_id")
);

-- CreateTable
CREATE TABLE "UserRoles" (
    "user_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "UserRoles_pkey" PRIMARY KEY ("user_id","role_id")
);

-- CreateTable
CREATE TABLE "Languages" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "native_title" TEXT NOT NULL,
    "short_code" TEXT NOT NULL,
    "is_rtl" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Languages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Parts_of_speech" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "short_title" TEXT,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Parts_of_speech_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Relation_rules" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "source_part_of_speech_id" INTEGER NOT NULL,
    "target_part_of_speech_id" INTEGER NOT NULL,
    "relation_type" "thesaurusRelationType" NOT NULL,

    CONSTRAINT "Relation_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pronunciation_categories" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Pronunciation_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Property_categories" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "description" TEXT,
    "is_mutually_exclusive" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Property_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pos_property_categories" (
    "part_of_speech_id" INTEGER NOT NULL,
    "property_category_id" INTEGER NOT NULL,

    CONSTRAINT "Pos_property_categories_pkey" PRIMARY KEY ("part_of_speech_id","property_category_id")
);

-- CreateTable
CREATE TABLE "Properties" (
    "id" SERIAL NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "value" VARCHAR(64) NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Properties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Domains" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "parent_id" INTEGER,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Domains_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dictionaries" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "source_language_id" INTEGER NOT NULL,
    "target_language_id" INTEGER NOT NULL,
    "word_count" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Dictionaries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Words" (
    "id" SERIAL NOT NULL,
    "dictionary_id" INTEGER NOT NULL,
    "part_of_speech_id" INTEGER NOT NULL,
    "value" VARCHAR(128) NOT NULL,
    "normalized_value" VARCHAR(128) NOT NULL,

    CONSTRAINT "Words_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pronunciations" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "category_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "audio" TEXT,

    CONSTRAINT "Pronunciations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Meanings" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "short_value" VARCHAR(128),
    "value" TEXT NOT NULL,
    "normalized_value" TEXT,
    "notes" TEXT,
    "cefr_level" "cefrLevel",
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Meanings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Examples" (
    "id" SERIAL NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "usage" TEXT NOT NULL,

    CONSTRAINT "Examples_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Meaning_domains" (
    "meaning_id" INTEGER NOT NULL,
    "domain_id" INTEGER NOT NULL,

    CONSTRAINT "Meaning_domains_pkey" PRIMARY KEY ("meaning_id","domain_id")
);

-- CreateTable
CREATE TABLE "Meaning_properties" (
    "meaning_id" INTEGER NOT NULL,
    "property_id" INTEGER NOT NULL,

    CONSTRAINT "Meaning_properties_pkey" PRIMARY KEY ("meaning_id","property_id")
);

-- CreateTable
CREATE TABLE "Meaning_relations" (
    "source_meaning_id" INTEGER NOT NULL,
    "target_meaning_id" INTEGER NOT NULL,
    "relation_type" "thesaurusRelationType" NOT NULL,

    CONSTRAINT "Meaning_relations_pkey" PRIMARY KEY ("source_meaning_id","target_meaning_id","relation_type")
);

-- CreateTable
CREATE TABLE "Translations" (
    "id" SERIAL NOT NULL,
    "dictionary_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "normalized_value" TEXT NOT NULL,
    "notes" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Collocations" (
    "id" SERIAL NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "normalized_value" TEXT NOT NULL,
    "notes" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Collocations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User_word_progress" (
    "user_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "status" "learningStatus" NOT NULL DEFAULT 'new',

    CONSTRAINT "User_word_progress_pkey" PRIMARY KEY ("user_id","word_id")
);

-- CreateTable
CREATE TABLE "Word_list_categories" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "dictionary_id" INTEGER NOT NULL,
    "parent_id" INTEGER,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "list_count" INTEGER NOT NULL DEFAULT 0,
    "word_count" INTEGER NOT NULL DEFAULT 0,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Word_list_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Word_lists" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "category_id" INTEGER NOT NULL,
    "word_count" INTEGER NOT NULL DEFAULT 0,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Word_lists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Word_list_items" (
    "word_list_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Word_list_items_pkey" PRIMARY KEY ("word_list_id","word_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_username_key" ON "Users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Roles_title_key" ON "Roles"("title");

-- CreateIndex
CREATE UNIQUE INDEX "Languages_title_key" ON "Languages"("title");

-- CreateIndex
CREATE UNIQUE INDEX "Languages_native_title_key" ON "Languages"("native_title");

-- CreateIndex
CREATE UNIQUE INDEX "Languages_short_code_key" ON "Languages"("short_code");

-- CreateIndex
CREATE UNIQUE INDEX "Pronunciation_categories_language_id_title_key" ON "Pronunciation_categories"("language_id", "title");

-- CreateIndex
CREATE UNIQUE INDEX "Property_categories_language_id_title_key" ON "Property_categories"("language_id", "title");

-- CreateIndex
CREATE UNIQUE INDEX "Domains_language_id_parent_id_title_key" ON "Domains"("language_id", "parent_id", "title");

-- AddForeignKey
ALTER TABLE "Phone_numbers" ADD CONSTRAINT "Phone_numbers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RolePermissions" ADD CONSTRAINT "RolePermissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "Roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RolePermissions" ADD CONSTRAINT "RolePermissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "Permissions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPermissions" ADD CONSTRAINT "UserPermissions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPermissions" ADD CONSTRAINT "UserPermissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "Permissions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserRoles" ADD CONSTRAINT "UserRoles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserRoles" ADD CONSTRAINT "UserRoles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "Roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Parts_of_speech" ADD CONSTRAINT "Parts_of_speech_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relation_rules" ADD CONSTRAINT "Relation_rules_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relation_rules" ADD CONSTRAINT "Relation_rules_source_part_of_speech_id_fkey" FOREIGN KEY ("source_part_of_speech_id") REFERENCES "Parts_of_speech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relation_rules" ADD CONSTRAINT "Relation_rules_target_part_of_speech_id_fkey" FOREIGN KEY ("target_part_of_speech_id") REFERENCES "Parts_of_speech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pronunciation_categories" ADD CONSTRAINT "Pronunciation_categories_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Property_categories" ADD CONSTRAINT "Property_categories_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pos_property_categories" ADD CONSTRAINT "Pos_property_categories_part_of_speech_id_fkey" FOREIGN KEY ("part_of_speech_id") REFERENCES "Parts_of_speech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pos_property_categories" ADD CONSTRAINT "Pos_property_categories_property_category_id_fkey" FOREIGN KEY ("property_category_id") REFERENCES "Property_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Properties" ADD CONSTRAINT "Properties_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Property_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Domains" ADD CONSTRAINT "Domains_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Domains" ADD CONSTRAINT "Domains_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "Domains"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dictionaries" ADD CONSTRAINT "Dictionaries_source_language_id_fkey" FOREIGN KEY ("source_language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dictionaries" ADD CONSTRAINT "Dictionaries_target_language_id_fkey" FOREIGN KEY ("target_language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_dictionary_id_fkey" FOREIGN KEY ("dictionary_id") REFERENCES "Dictionaries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_part_of_speech_id_fkey" FOREIGN KEY ("part_of_speech_id") REFERENCES "Parts_of_speech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pronunciations" ADD CONSTRAINT "Pronunciations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pronunciations" ADD CONSTRAINT "Pronunciations_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "Pronunciation_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meanings" ADD CONSTRAINT "Meanings_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Examples" ADD CONSTRAINT "Examples_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_domains" ADD CONSTRAINT "Meaning_domains_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_domains" ADD CONSTRAINT "Meaning_domains_domain_id_fkey" FOREIGN KEY ("domain_id") REFERENCES "Domains"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_properties" ADD CONSTRAINT "Meaning_properties_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_properties" ADD CONSTRAINT "Meaning_properties_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_relations" ADD CONSTRAINT "Meaning_relations_source_meaning_id_fkey" FOREIGN KEY ("source_meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meaning_relations" ADD CONSTRAINT "Meaning_relations_target_meaning_id_fkey" FOREIGN KEY ("target_meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Translations" ADD CONSTRAINT "Translations_dictionary_id_fkey" FOREIGN KEY ("dictionary_id") REFERENCES "Dictionaries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Translations" ADD CONSTRAINT "Translations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Translations" ADD CONSTRAINT "Translations_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Collocations" ADD CONSTRAINT "Collocations_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_word_progress" ADD CONSTRAINT "User_word_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_word_progress" ADD CONSTRAINT "User_word_progress_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_list_categories" ADD CONSTRAINT "Word_list_categories_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_list_categories" ADD CONSTRAINT "Word_list_categories_dictionary_id_fkey" FOREIGN KEY ("dictionary_id") REFERENCES "Dictionaries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_list_categories" ADD CONSTRAINT "Word_list_categories_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "Word_list_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_lists" ADD CONSTRAINT "Word_lists_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "Word_list_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_list_items" ADD CONSTRAINT "Word_list_items_word_list_id_fkey" FOREIGN KEY ("word_list_id") REFERENCES "Word_lists"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Word_list_items" ADD CONSTRAINT "Word_list_items_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
