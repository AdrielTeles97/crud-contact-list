import { Request, Response } from 'express'
import { createContact, getContacts, getContactsByUserId, updateContactId, deleteContact } from '../services/contacts.service'
import { z } from 'zod' 


export const schemaContact = z.object({
    name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    email: z.email().nonempty('Email é obrigatório'),
    phone: z.string().min(10, 'Telefone deve ter pelo menos 10 caracteres')
})

export const getAllContacts = async (req: Request, res: Response) => {
    try {
        const contacts = await getContacts()
        if(!contacts || contacts.length === 0) {
            return res.status(404).json({ message: 'Nenhum contato cadastrado'})
        }
        res.json(contacts)
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar contatos' })
    }
}

export const getContactById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ error: 'Id do contato é obrigatório'})
        }
        const contact = await getContactsByUserId(Number(id))
        if (!contact) {
            return res.status(404).json({ message: 'Contato não encontrado'})
        }

        return res.json({ contact })

    } catch (err) {
        return res.status(500).json({ error: 'Erro ao buscar dados' })
    }
}

//criar contatos
export const CreateContact = async (req: Request, res: Response) => {
    try {
        const parseData = schemaContact.safeParse(req.body)
        if (!parseData.success) {
            return res.status(400).json({ error: parseData.error.flatten().fieldErrors })
        }

        const data = parseData.data
        
        const result = await createContact(data)
        return res.status(201).json({ result })
    } catch (err) {
        return res.status(500).json({ error: 'Erro ao criar contato' })
    }   
}

export const schemaContactUpdate = z.object({
    name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    email: z.email().nonempty('Email é obrigatório').optional(),
    phone: z.string().min(10, 'Telefone deve ter pelo menos 10 caracteres').optional()
})

export const updateContact = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ error: 'Id do contato é obrigatório'})
        } 

        const parseData = schemaContactUpdate.safeParse(req.body)
        if(!parseData.success) {
            return res.status(400).json({ error: parseData.error.flatten().fieldErrors })
        }

        const data = parseData.data
        const newUser = await updateContactId(Number(id), data)
        if (!newUser) {
            return res.status(404).json({ message: 'Contato não encontrado' })
        }
        return res.json({ newUser })
    }   catch (err) {
            return res.status(500).json({ error: 'Erro ao atualizar contato' })
    }
}

export const deleteContactId = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ error: 'Id do contato é obrigatório' })
        }

        const searchContact = await getContactsByUserId(Number(id))
        if (!searchContact) {
            return res.status(404).json({ message: 'Contato não encontrado' })
        }

        const deletedContact = await deleteContact(Number(id))
        if (!deletedContact) {
            return res.status(404).json({ message: 'Erro ao deletar contato' })
        }

        return res.json({ deletedContact })
        
    } catch (err) {
        return res.status(500).json({ error: 'Erro ao deletar contato' })
    }
}