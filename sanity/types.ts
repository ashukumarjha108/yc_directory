export interface Author {
  _id: string;
  _type: "author";
  name: string;
  image?: string;
}

export interface Startup {
  _id: string;
  _type: "startup";
  title: string;
  description: string;
  image: string;
  category: string;
  views: number;
  _createdAt: string;
  author: Author;
}
