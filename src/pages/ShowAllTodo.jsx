import React, { useState, useEffect } from "react";
import todo from "./../assets/todo.png";
import Footer from "./../components/Footer";
import { supabase } from "./../libs/supabaseClient";
import { Link } from "react-router-dom";

export default function ShowAllTodo() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todo_tb")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase Error:", error);
      return;
    }

    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ฟังก์ชันลบข้อมูล
  const handleDelete = async (id) => {
    if (!window.confirm("คุณต้องการลบงานนี้ใช่หรือไม่?")) {
      return;
    }

    const { error } = await supabase
      .from("todo_tb")
      .delete()
      .eq("id", id);

    if (error) {
      alert("ลบไม่สำเร็จ");
      console.error(error);
      return;
    }

    alert("ลบสำเร็จ");
    fetchTodos(); // โหลดข้อมูลใหม่
  };

  return (
    <div className="w-8/12 border border-gray-200 shadow p-10 mx-auto mt-[30px] rounded bg-white">
      <img src={todo} alt="todo" className="w-[120px] mx-auto" />

      <h1 className="text-3xl text-center font-bold mt-10">
        Todo Management V.1.0
      </h1>

      <h2 className="text-xl text-center font-bold mt-4 text-blue-700">
        รายการงานทั้งหมด
      </h2>

      <div className="mt-5 flex justify-end">
        <Link
          to={"/addtodo"}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          เพิ่มงานใหม่
        </Link>
      </div>

      <table className="w-full border mt-5">
        <thead>
          <tr className="text-center bg-gray-200 font-bold">
            <td className="border p-2">No.</td>
            <td className="border p-2">วันที่สร้าง</td>
            <td className="border p-2">ชื่องาน</td>
            <td className="border p-2">สถานที่/รายละเอียด</td>
            <td className="border p-2">สถานะ</td>
            <td className="border p-2">ACTION</td>
          </tr>
        </thead>

        <tbody>
          {todos.length > 0 ? (
            todos.map((item, index) => (
              <tr key={item.id} className="text-center">
                <td className="border p-2">{index + 1}</td>

                <td className="border p-2">
                  {new Date(item.created_at).toLocaleDateString("th-TH")}
                </td>

                <td className="border p-2">{item.todo_name}</td>
                <td className="border p-2">{item.todo_where}</td>

                <td className="border p-2">
                  {item.todo_complete ? "✔ เสร็จแล้ว" : "⏳ ยังไม่เสร็จ"}
                </td>

                <td className="border p-2">
                  <div className="flex justify-center gap-3 text-blue-600 font-bold">

                    {/* แก้ไข */}
                    <Link to={`/updatetodo/${item.id}`} className="hover:text-blue-800">
                      แก้ไข
                    </Link>

                    <span className="text-gray-400 select-none">|</span>

                    {/* ลบ */}
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ลบ
                    </button>

                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-5 text-gray-500">
                ไม่มีข้อมูล
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Footer />
    </div>
  );
}
