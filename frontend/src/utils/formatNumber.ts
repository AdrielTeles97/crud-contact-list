export function formatPhone(phone: string) {
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length === 11) {
        // (99) 99999-9999
        return cleaned.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
    } else if (cleaned.length === 10) {
        // (99) 9999-9999
        return cleaned.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3')
    }
    return phone // retorna como está se não bater os padrões
}