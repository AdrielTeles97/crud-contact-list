import { Router } from 'express'
import * as contactsController from '../controllers/contacts.controller'

const router = Router()

router.get('/contacts', contactsController.getAllContacts)
router.get('/contacts/:id', contactsController.getContactById)
router.post('/contacts', contactsController.CreateContact)
router.put('/contacts/:id', contactsController.updateContact)
router.delete('/contacts/:id', contactsController.deleteContactId)

export default router