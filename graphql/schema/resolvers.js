import { UserList, MovieList } from "../FakeData.js"

export const resolvers = {
    Query: {
        users: () =>  {
            return UserList
        },
        user: (_, args) => {
            const id = args.id
            const user = UserList.find(x => Number(x.id) === Number(id))
            return user
        },
        movies: () => {
            return MovieList
        },
        movie: (_, args) => {
            const name = args.name
            const movie = MovieList.find(x => x.name.toLowerCase() === name.toLowerCase())
            return movie
        },
    },
    User: {
        favoriteMovies: ((_, args) => {
            return MovieList.filter(x => x.yearOfPublication > 2000 && x.yearOfPublication < 2010)
        }) 
    },
    Mutation: {
        createUser: (_, args) => {
            const user = args.input
            const lastId = UserList[UserList.length - 1].id
            user.id = lastId + 1
            UserList.push(user)
            return user
        },
        updateUsername: (_, args) => {
            const { id, newUsername } = args
            const foundUser = null
            UserList.forEach(user => {
                if (id === user.id) {
                    foundUser.username = newUsername
                    foundUser = user
                }
            })
            return foundUser
        },
        deleteUser: (_, args) => {
            const id = args.id
            const userIdx = UserList.findIndex(u => Number(u.id) === Number(id))
            UserList.splice(userIdx, 1)
            return null
        }
    }
}