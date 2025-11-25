import { relations } from 'drizzle-orm'
import {
  boolean,
  date,
  decimal,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

// Enums
export const requestStatusEnum = pgEnum('request_status', [
  'PENDING',
  'APPROVED',
  'COMPLETED',
  'CANCELLED',
])

// Categories table
export const categories = pgTable('categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Shelters table
export const shelters = pgTable('shelters', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  address: varchar('address', { length: 500 }).notNull(),
  latitude: decimal('latitude', { precision: 10, scale: 8 }).notNull(),
  longitude: decimal('longitude', { precision: 11, scale: 8 }).notNull(),
  capacity: integer('capacity').default(0),
  phone: varchar('phone', { length: 20 }),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Medicines table
export const medicines = pgTable('medicines', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  categoryId: uuid('category_id').references(() => categories.id),
  requiresPrescription: boolean('requires_prescription')
    .default(false)
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// ShelterMedicine (Stock) table - pivot table
export const shelterMedicines = pgTable('shelter_medicines', {
  id: uuid('id').primaryKey().defaultRandom(),
  shelterId: uuid('shelter_id')
    .references(() => shelters.id, { onDelete: 'cascade' })
    .notNull(),
  medicineId: uuid('medicine_id')
    .references(() => medicines.id, { onDelete: 'cascade' })
    .notNull(),
  quantity: integer('quantity').default(0).notNull(),
  expiryDate: date('expiry_date'),
  lotNumber: varchar('lot_number', { length: 50 }),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// MedicineRequest table
export const medicineRequests = pgTable('medicine_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  shelterId: uuid('shelter_id')
    .references(() => shelters.id, { onDelete: 'cascade' })
    .notNull(),
  medicineId: uuid('medicine_id')
    .references(() => medicines.id, { onDelete: 'cascade' })
    .notNull(),
  userLatitude: decimal('user_latitude', { precision: 10, scale: 8 }).notNull(),
  userLongitude: decimal('user_longitude', {
    precision: 11,
    scale: 8,
  }).notNull(),
  quantityRequested: integer('quantity_requested').default(1).notNull(),
  status: requestStatusEnum('status').default('PENDING').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Relations
export const categoriesRelations = relations(categories, ({ many }) => ({
  medicines: many(medicines),
}))

export const sheltersRelations = relations(shelters, ({ many }) => ({
  shelterMedicines: many(shelterMedicines),
  medicineRequests: many(medicineRequests),
}))

export const medicinesRelations = relations(medicines, ({ one, many }) => ({
  category: one(categories, {
    fields: [medicines.categoryId],
    references: [categories.id],
  }),
  shelterMedicines: many(shelterMedicines),
  medicineRequests: many(medicineRequests),
}))

export const shelterMedicinesRelations = relations(
  shelterMedicines,
  ({ one }) => ({
    shelter: one(shelters, {
      fields: [shelterMedicines.shelterId],
      references: [shelters.id],
    }),
    medicine: one(medicines, {
      fields: [shelterMedicines.medicineId],
      references: [medicines.id],
    }),
  }),
)

export const medicineRequestsRelations = relations(
  medicineRequests,
  ({ one }) => ({
    shelter: one(shelters, {
      fields: [medicineRequests.shelterId],
      references: [shelters.id],
    }),
    medicine: one(medicines, {
      fields: [medicineRequests.medicineId],
      references: [medicines.id],
    }),
  }),
)

// Types
export type Category = typeof categories.$inferSelect
export type NewCategory = typeof categories.$inferInsert

export type Shelter = typeof shelters.$inferSelect
export type NewShelter = typeof shelters.$inferInsert

export type Medicine = typeof medicines.$inferSelect
export type NewMedicine = typeof medicines.$inferInsert

export type ShelterMedicine = typeof shelterMedicines.$inferSelect
export type NewShelterMedicine = typeof shelterMedicines.$inferInsert

export type MedicineRequest = typeof medicineRequests.$inferSelect
export type NewMedicineRequest = typeof medicineRequests.$inferInsert
