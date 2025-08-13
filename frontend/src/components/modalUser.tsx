"use client"
import axios from 'axios'
import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { set, z } from 'zod'


type ModalUserProps = {
    onClose: () => void
    onSucess: () => void
}
export const ModalUser = ({ onClose, onSucess }: ModalUserProps) => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState<string | null>(null)
    const [messageType, setMessageType] = useState<'success' | 'error' | null >(null)

    const userSchema = z.object({
        name: z.string().min(1, "Nome é obrigatório"),
        email: z.email().min(1, "Email é obrigatório"),
        phone: z.string().min(1, "Telefone é obrigatório")
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const data = {
            name,
            email,
            phone
        }

        const safeData = userSchema.safeParse(data)
        if (!safeData.success) {
            const errors = safeData.error.flatten().fieldErrors;
            alert(`Erro: ${Object.values(errors).flat().join(", ")}`);  
            return  
        }

        try {
            await axios.post('http://localhost:3333/contacts', safeData.data)
            setName("")
            setEmail("")    
            setPhone("")
            setMessage("Usuário cadastrado com sucesso!")
            setMessageType('success')
            onSucess()
            setTimeout(() => {
                setMessage(null)
                setMessageType(null)
                onClose()
            }, 1500)
        } catch (err) {
            alert("Erro ao cadastrar usuário. Tente novamente mais tarde.");
        }
    }

    return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg max-w-md w-full">
                <div className="w-full flex items-center justify-between mb-4">
                    <h1 className="text-2xl font-medium">
                        Cadastro de cliente
                    </h1>
                    <button onClick={onClose}>
                        <X 
                            className="h-4 w-4 cursor-pointer hover:bg-gray-200 transition-colors" />
                    </button>
                </div>
                {message && (
                    <div className={`mb-2 text-center rounded p-2 ${messageType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name" className="text-sm text-gray-800 block">Nome</label>
                        <input 
                            type="text" 
                            id="name" 
                            placeholder="Digite seu nome"
                            className="border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 transition-colors text-gray-600"
                            required 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-sm text-gray-800 block">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            placeholder="email@teste.com"
                            className="border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 transition-colors text-gray-600" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="phone" className="text-sm text-gray-800 block">Telefone</label>
                        <input 
                            type="text" 
                            id="phone" 
                            placeholder="(91) 99999-9999"
                            className="border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 transition-colors text-gray-600" 
                            required
                            maxLength={12}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center gap-1 bg-blue-500 rounded-lg px-4 py-2 text-white hover:bg-blue-600 transition-colors cursor-pointer w-full justify-center">
                        <Plus className="h-4 w-4" />
                        Cadastrar
                    </button>
                </form>
            </div>
        </div>
    )
}
