export const ValidationMessages: { [key: string]: { [key: string]: string } } =
  {
    title: {
      required: 'Title is required',
      minlength: 'Title must be at least 3 characters',
    },
    description: {
      required: 'Description is required',
      minlength: 'Description must be at least 10 characters',
    },
    image: {
      required: 'image is required',
    },
    author: {
      required: 'Author is required',
    },
    price: {
      required: 'Price is required',
    },
  };
