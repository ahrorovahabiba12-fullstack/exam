/*
  Warnings:

  - A unique constraint covering the columns `[resource,action]` on the table `Permissions` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Permissions_resource_action_key" ON "Permissions"("resource", "action");
