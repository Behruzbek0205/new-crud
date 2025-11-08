  import React from "react";
  import { useDispatch, useSelector } from "react-redux";
  import { GrEdit } from "react-icons/gr";
  import { AiOutlineDelete } from "react-icons/ai";
  import { deleteUser } from "../../redux/userSlice";

  const Student = () => {
    const users = useSelector((state) => state.user.value);
    const dispatch = useDispatch();

    const handledelete = (id) => {
      dispatch(deleteUser(id));
    };

    return (
      <div className="all w-[1200px] ml-[300px] mt-[-622px]">
        <div className="top">
          <div className="grid grid-cols-7 w-[1210px] text-[#ACACAC] font-semibold px-4">
            <p>Url</p>
            <p>Name</p>
            <p>Email</p>
            <p>Phone</p>
            <p>Enroll Number</p>
            <p>Date of admission</p>
            <p className="text-right">Actions</p>
          </div>
        </div>
        <div className="max-w-[1240px] mt-6 flex flex-col gap-4">
          {users.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-7 items-center bg-[#F2EAE1] p-3 rounded-lg w-[1210px]"
            >
              <div>
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-[60px] h-[60px] object-cover rounded-full"
                />
              </div>
              <p>{item.name}</p>
              <p>{item.email}</p>
              <p>{item.phone}</p>
              <p>{item.number}</p>
              <p>{item.date}</p>
              <div className="flex justify-end gap-4 text-xl text-[#FEAF00]">
                <GrEdit className="cursor-pointer" />
                <AiOutlineDelete
                  onClick={() => handledelete(item.id)}
                  className="cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  export default Student;
