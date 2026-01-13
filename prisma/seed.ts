import "dotenv/config";
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.ts';

const adapter = new PrismaMariaDb({
    host: (process.env.DATABASE_HOST) || "",
    user: (process.env.DATABASE_USER) || "",
    password: (process.env.DATABASE_PASSWORD) || "",
    database: process.env.DATABASE_NAME || "",
    connectionLimit: 5
});
const prisma = new PrismaClient({ adapter });

const movies = [
    {
        title: "The Dark Knight",
        releaseYear: 2008,
        genre: ["Action", "Crime", "Drama"],
        rating: 9.0,
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        title: "Inception",
        releaseYear: 2010,
        genre: ["Action", "Adventure", "Sci-Fi"],
        rating: 8.8,
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        posterUrl: "https://image.tmdb.org/t/p/w500/ljsZTbVsrIyqkyqM08mwESwU6TE.jpg"
    },
    {
        title: "The Matrix",
        releaseYear: 1999,
        genre: ["Action", "Sci-Fi"],
        rating: 8.7,
        description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
        posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpQUk5H.jpg"
    },
    {
        title: "Interstellar",
        releaseYear: 2014,
        genre: ["Adventure", "Drama", "Sci-Fi"],
        rating: 8.6,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniL6C8z19uVOtY5zRKRP6S.jpg"
    },
    {
        title: "The Shawshank Redemption",
        releaseYear: 1994,
        genre: ["Drama"],
        rating: 9.3,
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
    },
    {
        title: "Pulp Fiction",
        releaseYear: 1994,
        genre: ["Crime", "Drama"],
        rating: 8.9,
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"
    },
    {
        title: "The Godfather",
        releaseYear: 1972,
        genre: ["Crime", "Drama"],
        rating: 9.2,
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vvf7C7OhFBcWhx6CMo9.jpg"
    },
    {
        title: "Fight Club",
        releaseYear: 1999,
        genre: ["Drama"],
        rating: 8.8,
        description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
        posterUrl: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"
    },
    {
        title: "Forrest Gump",
        releaseYear: 1994,
        genre: ["Drama", "Romance"],
        rating: 8.8,
        description: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.",
        posterUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg"
    },
    {
        title: "Spirited Away",
        releaseYear: 2001,
        genre: ["Animation", "Adventure", "Family"],
        rating: 8.6,
        description: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
        posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUKGudW53yola.jpg"
    },
    {
        title: "Parasite",
        releaseYear: 2019,
        genre: ["Comedy", "Thriller", "Drama"],
        rating: 8.5,
        description: "All-unemployed Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
        posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
    },
    {
        title: "The Lord of the Rings: The Return of the King",
        releaseYear: 2003,
        genre: ["Adventure", "Fantasy", "Action"],
        rating: 9.0,
        description: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
        posterUrl: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg"
    },
    {
        title: "Avengers: Endgame",
        releaseYear: 2019,
        genre: ["Action", "Adventure", "Sci-Fi"],
        rating: 8.4,
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        title: "Gladiator",
        releaseYear: 2000,
        genre: ["Action", "Adventure", "Drama"],
        rating: 8.5,
        description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
    },
    {
        title: "Titanic",
        releaseYear: 1997,
        genre: ["Drama", "Romance"],
        rating: 7.9,
        description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
        posterUrl: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
    }
]

async function main() {
    console.log("Seeding movies...")

    for (const movie of movies) {
        await prisma.movie.create({
            data: {
                title: movie.title,
                releaseYear: movie.releaseYear,
                rating: movie.rating,
                description: movie.description,
                posterUrl: movie.posterUrl,
                genres: {
                    connectOrCreate: movie.genre.map((g) => ({
                        where: { name: g },
                        create: { name: g },
                    })),
                },
            },
        })
    }

    console.log("Seeding completed successfully.")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })