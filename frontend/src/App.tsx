'use client'
import axios from 'axios'
import { Pencil, Plus, Trash } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Contact } from './types/contacts'
import { formatPhone } from './utils/formatNumber'
import { ModalUser } from './components/modalUser'

export default function HomePage() {
    const [contacts, setContacts] = useState<Contact[]>([])
    const [showModal, setShowModal] = useState(false)

    const fetchContacts = async () => {
        try {
            const response = await axios.get('http://localhost:3333/contacts')
            if (response.status === 200) {
                setContacts(response.data)
            }
        } catch (err) {
            console.error('Error fetching contacts:', err)
        }
    } 

    useEffect(() => {
        fetchContacts()
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm('Tem certeza que deseja deletar este contato ?')) return
        try {
            const response = await axios.delete(`http://localhost:3333/contacts/${id}`)
            if (response.status === 200) {
                fetchContacts()
            }
    
        } catch (err) {
            console.error('Error deleting contact:', err)
            alert('Erro ao deletar contato. Tente novamente mais tarde.')
        }        
    }

    return (
        <div className="min-h-screen bg-gray-100 border-4 border-amber-200">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-baseline py-8 border-b border-gray-300 ">
                    <h2 className="text-3xl font-bold">Lista de contatos</h2>
                    <button 
                    className="flex items-center gap-1 bg-blue-500 rounded-lg px-4 py-2 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                    onClick={() => setShowModal(!showModal)}
                    >
                        <Plus className="h-6 w-6 " />
                        Criar contato
                    </button>
                </div>
                {showModal && (
                    <ModalUser onClose={() => setShowModal(false)} onSucess={fetchContacts} />
                )}
                <div className="p-6 shadow-sm my-8">
                    <div className="space-y-2 mb-4">
                        <h1 className="text-2xl font-light">Seus contatos</h1>
                        <div className="h-1 bg-gray-200"></div>
                        <div>
                            {contacts.map(contact => (
                                <div className="shadow-sm p-4 rounded-lg my-4 bg-white flex items-center justify-between" key={contact.id}>
                                    <div className="flex flex-col">
                                        <span className="text-sm text-gray-600">Id: {contact.id}</span>
                                        <h2 className="text-xl">{contact.name}</h2>
                                        <span className="text-sm text-gray-600">{contact.email}</span>
                                        <span className="text-sm ">{formatPhone(contact.phone)}</span>
                                    </div>
                                    <div>
                                        <button
                                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                                            <Pencil className="h-4 w-4 text-blue-500 hover:text-blue-600 transition-colors" />
                                        </button>
                                        <button
                                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                                            onClick={() => handleDelete(contact.id)}
                                        >
                                            <Trash className="h-4 w-4 text-red-500 hover:text-red-600 transition-colors" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
