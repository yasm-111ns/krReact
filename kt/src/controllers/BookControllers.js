import Book from "../models/Book.js";

class BookController {
  async CreateBook(req, res) {
    try {
      const { title, author, genre, year, cover, userId } = req.body;

      const newBook = await Book.create({
        title, author, genre, year, cover, userId
      })

      res.status(200).json(newBook)
    } catch (err) {
      res.status(500).json("Ошибка при добавлении товара: " + err)
    }
}

async getBook(req, res) {
    try {
      const books = await Book.find();
      res.json(books);
      console.log(books);
    } catch (error) {
      console.log("ошибка при получении книг:" + error);
    }
  }

  async addBook(req, res) {
    try {
      console.log(req.files);

      const { title, author, genre, year, cover, userId  } = req.body
      const newBook = await Book.create({
        title, author, genre, year, cover, userId
      })

      await newBook.save();
      res.send("книга успешно добавлена")

    } catch (error) {
      console.log("" + error);
    }
  }


  async patchBook(req, res) {
    try {
      const { id } = req.params

      const { title, author, genre, year, cover } = req.body;

      const UpdateBook = await Book.findByIdAndUpdate(id, {
        title, author, genre, year, cover
      });

      if (!UpdateBook) {
        res.send("Такой книги не существует!")
      }

      res.send("Данные успешно изменены!")
    } catch (error) {
      console.log("Ошибка, не удалось выполнить команду!" + error);

    }
  }

  async putBook(req, res) {
    try {
      const { id } = req.params
      const { title, author, genre, year, cover, userId} = req.body;

      const UpdateBook = await Book.findByIdAndUpdate(id, {
        title, author, genre, year, cover, userId
      });

    } catch (error) {
      console.log("" + error);


    }
  }

  async deleteBook(req, res) {
    try {
      const { id } = req.params
      console.log(id);

      const book = await Book.findByIdAndDelete(id)

      if(!book){
        return (req,res)
      }
      

      res.send("книга успешно удалена")

    } catch (error) {
      console.log("ошибка при удалении книги:" + error);

    }
  }


}

export default new BookController();
