export type Product = {
    id: string
    name: string
    nameAr: string         // Nom en arabe
    tifinagh: string       // Inscription tifinagh
    subtitle: string
    tagline: string        // Courte accroche
    price: number          // Prix en centimes (ex: 18900 = 189,00€)
    category: 'femme' | 'homme' | 'enfant' | 'mixte'
    description: string
    story: string          // Texte narratif de la pièce
    images: string[]       // Tableau de chemins d'images
    stripeLink: string     // Lien Stripe Payment Link
    sizes: string[]
    inStock: boolean
    limited: boolean       // Série limitée ?
    collection: 'qadim' | 'mizan'
}

export const products: Product[] = [
    {
        id: 'qadim-femme',
        name: 'QADIM',
        nameAr: 'قديم',
        tifinagh: 'ⵇⴷⵉⵎ',
        subtitle: "L'originel — Femme",
        tagline: 'La transmission dans chaque couture.',
        price: 15000, // **** Remplacer par le prix réel en centimes (ex: 28900 pour 289€)
        category: 'femme',
        description:
            "Ensemble sobre et affirmé. Pensé comme une silhouette ancrée, il allie lignes structurées et présence silencieuse. Une élégance intemporelle, une dignité sans bruit.",
        story:
            "QADIM signifie « ancien », « originel » en arabe. Il incarne la mémoire des formes transmises, la solidité tranquille de ce qui précède et guide. Symbole de transmission intergénérationnelle.",
        images: [
            '/images/products/qadim-femme-1.jpg',
            '/images/products/qadim-femme-2.jpg',
            '/images/products/qadim-femme-3.jpg',
        ],
        stripeLink: '****', // **** Remplacer par le Payment Link Stripe
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        inStock: true,
        limited: true,
        collection: 'qadim',
    },
    {
        id: 'qadim-homme',
        name: 'QADIM',
        nameAr: 'قديم',
        tifinagh: 'ⵇⴷⵉⵎ',
        subtitle: "L'originel — Homme",
        tagline: 'La transmission dans chaque couture.',
        price: 15000, // ****
        category: 'homme',
        description:
            "Ensemble sobre et affirmé. Lignes structurées, présence silencieuse. Pour ceux qui avancent avec la mémoire de ceux qui les ont précédés.",
        story:
            "QADIM, déclinaison homme. Même exigence de coupe, même ancrage dans l'originel. Une silhouette qui porte plus que des formes.",
        images: [
            '/images/products/qadim-homme-1.jpg',
            '/images/products/qadim-homme-2.jpg',
        ],
        stripeLink: '****', // ****
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        inStock: true,
        limited: true,
        collection: 'qadim',
    },
    {
        id: 'qadim-enfant',
        name: 'QADIM',
        nameAr: 'قديم',
        tifinagh: 'ⵇⴷⵉⵎ',
        subtitle: "L'originel — Enfant",
        tagline: 'Transmettre dès le premier jour.',
        price: 15000, // ****
        category: 'enfant',
        description:
            "La même silhouette ancrée, adaptée aux plus jeunes. Une élégance sobre et digne, pour grandir dans la transmission.",
        story:
            "QADIM enfant. La mémoire se transmet dès les premiers pas. Une pièce pensée pour la famille, dans la cohérence de l'ADN MESSALI.",
        images: [
            '/images/products/qadim-enfant-1.jpg',
            '/images/products/qadim-enfant-2.jpg',
        ],
        stripeLink: '****', // ****
        sizes: ['2A', '4A', '6A', '8A', '10A', '12A'],
        inStock: true,
        limited: true,
        collection: 'qadim',
    },
    {
        id: 'mizan-femme',
        name: 'MIZAN',
        nameAr: 'ميزان',
        tifinagh: 'ⵎⵉⵣⴰⵏ',
        subtitle: "L'équilibre — Femme",
        tagline: 'Exister sans s\'expliquer.',
        price: 15000, // ****
        category: 'femme',
        description:
            "Robe droite, structurée. Elle ne suit ni tendance ni genre. Sa présence repose sur la ligne, l'axe, la régularité. Pour celles qui avancent avec stabilité et présence.",
        story:
            "MIZAN signifie « équilibre », « justesse » en arabe. Il évoque la mesure intérieure, la symétrie invisible entre les êtres, les énergies et les temps. Une verticalité sobre et ancrée.",
        images: [
            '/images/products/mizan-femme-1.jpg',
            '/images/products/mizan-femme-2.jpg',
            '/images/products/mizan-femme-3.jpg',
        ],
        stripeLink: '****', // ****
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        inStock: true,
        limited: true,
        collection: 'mizan',
    },
    {
        id: 'mizan-homme',
        name: 'MIZAN',
        nameAr: 'ميزان',
        tifinagh: 'ⵎⵉⵣⴰⵏ',
        subtitle: "L'équilibre — Homme",
        tagline: 'Exister sans s\'expliquer.',
        price: 15000, // ****
        category: 'homme',
        description:
            "Pièce droite et structurée, mixte par nature. Ni tendance, ni genre — une présence axiale, intemporelle. Pour ceux qui avancent sans bruit.",
        story:
            "MIZAN déclinaison homme. La même verticalité, la même justesse. Une pièce pour exister sans s'expliquer.",
        images: [
            '/images/products/mizan-homme-1.jpg',
            '/images/products/mizan-homme-2.jpg',
        ],
        stripeLink: '****', // ****
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        inStock: true,
        limited: true,
        collection: 'mizan',
    },
    {
        id: 'mizan-enfant',
        name: 'MIZAN',
        nameAr: 'ميزان',
        tifinagh: 'ⵎⵉⵣⴰⵏ',
        subtitle: "L'équilibre — Enfant",
        tagline: 'L\'équilibre, dès le début.',
        price: 15000, // ****
        category: 'enfant',
        description:
            "MIZAN adapté aux enfants. La même ligne droite, la même sobriété. Une pièce famille, cohérente avec l'ADN MESSALI.",
        story:
            "MIZAN enfant. L'équilibre n'attend pas l'âge adulte. Une silhouette juste, pour grandir dans la verticalité.",
        images: [
            '/images/products/mizan-enfant-1.jpg',
            '/images/products/mizan-enfant-2.jpg',
        ],
        stripeLink: '****', // ****
        sizes: ['2A', '4A', '6A', '8A', '10A', '12A'],
        inStock: true,
        limited: true,
        collection: 'mizan',
    },
]

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id)
}

export function getProductsByCollection(collection: 'qadim' | 'mizan'): Product[] {
    return products.filter((p) => p.collection === collection)
}

export function formatPrice(cents: number): string {
    if (cents === 0) return 'Prix sur demande'
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
    }).format(cents / 100)
}