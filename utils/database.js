import {faker} from '@faker-js/faker';

faker.seed(123);

const users = [{
    id: 1,
    name: "Nour",
    email: "nour@website.com",
    hashedPassword: "$2b$10$MmwpYo30v6CAJUUV1Kpf/.gs01FKMGqt",
    age: 20
}];

for(let i = 0; i < 14; i++)
{
    const newUser = {id:i+2};
    newUser.name = faker.person.fullName();
    newUser.email = faker.internet.email();
    newUser.hashedPassword= '$2a$10$' + faker.string.alphanumeric({ length: { min: 12, max: 30 } });
    newUser.age = faker.number.int({min:5, max: 120}); 
    users.push(newUser);

}

const books = Array.from({ length: 15 }, (_,index) => ({
  id: index+1,
  title: faker.book.title(),
  author: faker.book.author(),
  price: faker.commerce.price({ min: 5, max: 50 }),
  genre: faker.book.genre(),
  inStock: faker.datatype.boolean()
}));

export {books,users};