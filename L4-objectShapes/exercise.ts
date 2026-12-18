// 1
interface BlogPost {
    id: number,
    title: string,
    author: {
        name: string,
        bio?: string
    },
    tags: string[],
    readonly publishedAt: Date
}

// 2
interface User { permission: string }

interface AdminUser extends User { role: string }

type cashier = User & { role: string }

// 3
// Because the first is a fresh data, and the latter is an existing data, and an existing data is okay to be assigned to User.