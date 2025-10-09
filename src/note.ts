import { Elysia, t } from 'elysia'
import { userService } from './user'

const inventoryItem = t.Object({
    id: t.String(),
    itemNo: t.Number(),
    namaBarang: t.String(),
    jenis: t.String(),
    jumlah: t.Number(),
    kondisi: t.String(),
    lokasi: t.String(),
    kepemilikan: t.String(),
    foto: t.Optional(t.String()),
    author: t.String(),
    createdAt: t.Date()
})

type InventoryItem = typeof inventoryItem.static

class Inventory {
    constructor(
        public data: InventoryItem[] = [
            {
                id: 'B2-PC1',
                itemNo: 1,
                namaBarang: 'PC ASUS TUF 4090',
                jenis: 'Elektronik',
                jumlah: 3,
                kondisi: 'Bagus',
                lokasi: 'Ruang Utama',
                kepemilikan: 'Lab',
                foto: '',
                author: 'admin',
                createdAt: new Date()
            },
            {
                id: 'B2-M1',
                itemNo: 2,
                namaBarang: 'Monitor LG UltraWide',
                jenis: 'Elektronik',
                jumlah: 3,
                kondisi: 'Bagus',
                lokasi: 'Ruang Utama',
                kepemilikan: 'Lab',
                foto: '',
                author: 'admin',
                createdAt: new Date()
            },
            {
                id: 'B2-M2',
                itemNo: 3,
                namaBarang: 'Keyboard Asus TUF + Mouse',
                jenis: 'Elektronik',
                jumlah: 3,
                kondisi: 'Bagus',
                lokasi: 'Ruang Utama',
                kepemilikan: 'Lab',
                foto: '',
                author: 'admin',
                createdAt: new Date()
            },
            {
                id: 'B2-M3',
                itemNo: 4,
                namaBarang: 'Monitor Kecil Compaq',
                jenis: 'Elektronik',
                jumlah: 3,
                kondisi: 'Pemakaian',
                lokasi: 'Ruang Utama',
                kepemilikan: 'Lab',
                foto: '',
                author: 'admin',
                createdAt: new Date()
            },
            {
                id: 'B2-VR1',
                itemNo: 5,
                namaBarang: 'Monitor Lenovo 21 inch',
                jenis: 'Elektronik',
                jumlah: 3,
                kondisi: 'Bagus',
                lokasi: 'Ruang Utama',
                kepemilikan: 'Lab',
                foto: '',
                author: 'admin',
                createdAt: new Date()
            }
        ]
    ) {}

    add(item: Omit<InventoryItem, 'id' | 'createdAt'>) {
        const id = `B2-${Date.now()}-${Math.random().toString(36).substr(2, 3)}`; // Generate unique ID
        const newItem = {
            ...item,
            id,
            createdAt: new Date()
        }
        this.data.push(newItem)
        return newItem
    }

    remove(id: string) {
        const index = this.data.findIndex(item => item.id === id)
        if (index === -1) return null
        return this.data.splice(index, 1)[0]
    }

    update(id: string, updates: Partial<InventoryItem>) {
        const index = this.data.findIndex(item => item.id === id)
        if (index === -1) return null
        this.data[index] = { ...this.data[index], ...updates }
        return this.data[index]
    }

    search(query: string) {
        return this.data.filter(item => 
            item.namaBarang.toLowerCase().includes(query.toLowerCase()) ||
            item.jenis.toLowerCase().includes(query.toLowerCase()) ||
            item.id.toLowerCase().includes(query.toLowerCase())
        )
    }
}

export const note = new Elysia({ prefix: '/inventory' })
    .use(userService)
    .decorate('inventory', new Inventory())
    .model({
        inventoryItem: t.Omit(inventoryItem, ['author', 'createdAt'])
    })
    .onTransform(function log({ body, params, path, request: { method } }) {
        console.log(`${method} ${path}`, {
            body,
            params
        })
    })
    .get('/', ({ inventory }) => inventory.data)
    .get('/search/:query', ({ inventory, params: { query } }) => inventory.search(query))
    .guard({
    	auth: true
    })
    .put(
        '/',
        ({ inventory, body: { itemNo, namaBarang, jenis, jumlah, kondisi, lokasi, kepemilikan, foto }, username }) =>
            inventory.add({ itemNo, namaBarang, jenis, jumlah, kondisi, lokasi, kepemilikan, foto, author: username }),
        {
            body: 'inventoryItem'
        }
    )
    .get(
        '/:id',
        ({ inventory, params: { id }, status }) => {
            const item = inventory.data.find(item => item.id === id);
            return item ?? status(404, 'Item Not Found')
        },
        {
            params: t.Object({
                id: t.String()
            })
        }
    )
    .guard({
        params: t.Object({
            id: t.String()
        })
    })
    .delete('/:id', ({ inventory, params: { id }, status }) => {
        const itemExists = inventory.data.some(item => item.id === id);
        if (itemExists) return inventory.remove(id);

        return status(422)
    })
    .patch(
        '/:id',
        ({ inventory, params: { id }, body: { itemNo, namaBarang, jenis, jumlah, kondisi, lokasi, kepemilikan, foto }, status, username }) => {
            const itemExists = inventory.data.some(item => item.id === id);
            if (itemExists)
                return inventory.update(id, { itemNo, namaBarang, jenis, jumlah, kondisi, lokasi, kepemilikan, foto, author: username })

            return status(422)
        },
        {
            auth: true,
            body: 'inventoryItem'
        }
    )