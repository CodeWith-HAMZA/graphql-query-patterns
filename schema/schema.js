const graphql = require("graphql");
const {
  GraphQLObjectType,
  GraphQLString,
  GraphQLID,
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLList,
  GraphQLSchema,
  GraphQLNonNull,
} = graphql;

// dummy data

const users = [
  { id: "1", name: "Rafi", email: "therafiali@gmail.com" },
  { id: "2", name: "Ali", email: "ali@now.com" },
];

const items = [
  {
    id: "e4e39e95-c7bc-4ea0-a750-d38cd493dc4d",
    text: "Milk",
    qty: "5",
    completed: false,
    userId: "1",
  },
  {
    id: "4237305f-baab-4dee-8258-b06231f12668",
    text: "Eggs",
    qty: "18",
    completed: true,
    userId: "1",
  },
  {
    id: "1fb68592-7bf4-4341-8356-335be13751f4",
    text: "Juice",
    qty: "1",
    completed: false,
    userId: "2",
  },
];

// define schema types

const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: {
      type: GraphQLID,
    },
    name: {
      type: GraphQLString,
    },
    email: {
      type: GraphQLString,
    },
  }),
});

const ItemType = new GraphQLObjectType({
  name: "Item",
  fields: () => ({
    id: {
      type: GraphQLID,
    },
    text: {
      type: GraphQLString,
    },
    qty: {
      type: GraphQLFloat,
    },
    completed: {
      type: GraphQLBoolean,
    },
    user: {
      type: UserType,
      resolve(parent, args) {
        return users.find((user) => user.id === parent.userId);
      },
    },
  }),
});

// define query
const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    items: {
      type: new GraphQLList(ItemType),
      args: { userId: { type: GraphQLID } },
      resolve(parent, args) {
        return items.filter((item) => item.userId == args.userId);
      },
    },
  },
});

// MUtatation Write
const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addItem: {
      type: ItemType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        text: { type: new GraphQLNonNull(GraphQLString) },
        qty: { type: new GraphQLNonNull(GraphQLFloat) },
        completed: { type: new GraphQLNonNull(GraphQLBoolean) },
        userId: { type: new GraphQLNonNull(GraphQLID) },
      },

      async resolve(parent, args) {
        const arrLength = items.push(args);
        return items[arrLength - 1];
      },
    },
  },
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});
