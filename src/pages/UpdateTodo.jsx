import React, { useEffect, useState } from "react";
import todo from "./../assets/todo.png";
import Footer from "./../components/Footer";
import { Link, useParams, useNavigate } from "react-router-dom";
import { supabase } from "../libs/supabaseClient";

export default function UpdateTodo() {
  const [todo_name, setTodoName] = useState("");
  const [todo_detail, setTodoDetail] = useState("");
  const [todo_complete, setTodoComplete] = useState(false);

  const { id } = useParams();       // รับ id จาก URL
  const navigate = useNavigate();   // ใช้สำหรับ redirect

  // โหลดข้อมูลเดิมมาโชว์บนหน้าจอ
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("todo_tb")
        .select("*")
        .eq("id", id)
        .single();          // ดึงแค่ 1 แถว

      if (error) {
        console.error("Supabase Error:", error);
        return;
      }

      // นำข้อมูลเดิมใส่ลงใน state
      setTodoName(data.todo_name);
      setTodoDetail(data.todo_where);
      setTodoComplete(data.todo_complete);
    };

    fetchData();
  }, [id]);

  // ฟังก์ชันอัปเดตข้อมูล
  const handleSaveClick = async () => {
    if (todo_name.trim() === "" || todo_detail.trim() === "") {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const { error } = await supabase
      .from("todo_tb")
      .update({
        todo_name: todo_name,
        todo_where: todo_detail,
        todo_complete: todo_complete,
      })
      .eq("id", id);

    if (error) {
      console.error("Supabase Error:", error);
      alert("เกิดข้อผิดพลาดในการแก้ไข!");
      return;
    }

    alert("แก้ไขสำเร็จ!");
    navigate("/showalltodo"); // กลับหน้าเดิม
  };

  return (
    <div>
      <div className="w-8/12 border border-gray-200 shadow p-10 mx-auto mt-30 rounded">
        <img src={todo} alt="todo" className="w-30 mx-auto" />

        <h1 className="text-3xl text-center font-bold mt-7 text-blue-700">
          Todo Management V.1.0
        </h1>

        <h1 className="text-xl text-center font-bold mt-4 text-blue-700">
          แก้ไขข้อมูลงาน
        </h1>

        {/* ชื่องาน */}
        <div className="mt-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            ชื่องาน
          </label>

          <input
            value={todo_name}
            onChange={(e) => setTodoName(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
            type="text"
            placeholder="Enter todo name..."
          />
        </div>

        {/* รายละเอียดงาน */}
        <div className="mt-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            รายละเอียดงาน
          </label>

          <input
            value={todo_detail}
            onChange={(e) => setTodoDetail(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
            type="text"
            placeholder="Enter todo detail..."
          />
        </div>

        {/* สถานะงาน */}
        <div className="my-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            สถานะงาน
          </label>
          <select
            className="w-full border p-2 rounded"
            value={todo_complete ? "1" : "0"}
            onChange={(e) => setTodoComplete(e.target.value === "1")}
          >
            <option value="1">✅ เสร็จ</option>
            <option value="0">❌ ไม่เสร็จ</option>
          </select>
        </div>

        {/* ปุ่มบันทึก */}
        <button
          onClick={handleSaveClick}
          className="bg-blue-500 hover:bg-blue-700 text-white w-full font-bold py-2 px-4 rounded"
          type="button"
        >
          บันทึกแก้ไขงาน
        </button>

        {/* ปุ่มกลับ */}
        <Link
          to="/showalltodo"
          className="block w-full text-center mx-auto mt-5"
        >
          กลับไปหน้าแสดงข้อมูลงาน
        </Link>
      </div>

      <Footer />
    </div>
  );
}
