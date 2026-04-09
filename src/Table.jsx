import { CiTrash } from "react-icons/ci";
import supabase from "./supabaseClient";
import { DoneBadge, NotYetBadge } from "./Badges";
export default function Table({ books, setBooks }) {
  // This Function for Update The Book
  const updateBook = async (id, status) => {
    const { error } = await supabase
      .from("books")
      .update({ status: !status })
      .eq("id", id);
    if (error) {
      console.log("Sometinhg Worong", error);
    } else {
      setBooks((prev) =>
        prev.map((book) =>
          book.id === id ? { ...book, status: !status } : book
        )
      );
    }
  };
  // This Function for Delete The Book
  const deleteBook = async (id) => {
    const { error } = await supabase.from("books").delete().eq("id", id);
    if (error) {
      console.log("Sometinhg Worong", error);
    } else {
      setBooks((prev) => prev.filter((book) => book.id !== id));
    }
  };
  return (
    <div>
      <div className="overflow-x-auto ">
        <table className="min-w-full divide-y-2 divide-gray-200 dark:divide-gray-700">
          <thead className="ltr:text-left rtl:text-center">
            <tr className="*:font-medium *:text-gray-900 dark:*:text-white">
              <th className="px-3 py-2 whitespace-nowrap">العنوان</th>
              <th className="px-3 py-2 whitespace-nowrap">المؤلف</th>
              <th className="px-3 py-2 whitespace-nowrap">الحالة</th>
              <th className="px-3 py-2 whitespace-nowrap">
                تاريخ الإضافة / التاريخ{" "}
              </th>
              <th className="px-3 py-2 whitespace-nowrap"></th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {books.map((book) => (
              <tr
                key={book.id}
                className="*:text-gray-900 *:first:font-medium dark:*:text-white"
              >
                <td className="px-3 py-2 whitespace-nowrap">{book.title}</td>
                <td className="px-3 py-2 whitespace-nowrap">{book.author}</td>
                <td
                  className="px-3 py-2 whitespace-nowrap"
                  role="button"
                  onClick={() => updateBook(book.id, book.status)}
                >
                  {book.status ? <DoneBadge /> : <NotYetBadge />}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  {new Date(book.created_at).toLocaleString("ar-YE", {
                    dateStyle: "medium",
                  })}
                </td>

                <td role="button" className="px-3 py-2 whitespace-nowrap">
                  <CiTrash onClick={() => deleteBook(book.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
