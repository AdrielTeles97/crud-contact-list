import { db } from '../../services/db'
import { Prisma } from '../generated/prisma'

export const getContacts = async () => {
    return db.contacts.findMany()
}

export const getContactsByUserId = async (id: number) => {
    return db.contacts.findFirst({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true
        }
    })
}

export const createContact = async (data: Prisma.contactsCreateInput) => {
    return db.contacts.create({ data })
}

export const updateContactId = async (id: number, data: Prisma.contactsUpdateInput) => {
    return db.contacts.update({
        where: { id },
        data: {
            ...data,
            updatedAt: new Date()
        }
    })
}

export const deleteContact = async (id: number) => {
    return db.contacts.delete({
        where: { id },
        select: {
            id: true,
            name: true,
        }
    })
}