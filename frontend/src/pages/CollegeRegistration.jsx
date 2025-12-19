import { useState } from "react";
import { LogoHeader, CollegeDetails, StudentDetails, FileUpload, SubmitButton } from "../components";

const CollegeRegistration = () => {
  const [formData, setFormData] = useState({
    collegeName: "",
    location: "",
    contactName: "",
    email: "",
    phone: "",
    totalStudents: "",
    departmentCounts: "",
  });

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload student Excel file");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) =>
      data.append(key, formData[key])
    );
    data.append("studentExcel", file);

    try {
      const res = await fetch("http://localhost:4000/api/college/register", {
        method: "POST",
        body: formData,
      });


      const result = await res.json();
      setMessage(result.message);
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen  bg-[#41644A] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-[#89986D] shadow-lg rounded-lg p-8">
        <LogoHeader />

        <form onSubmit={handleSubmit} className="space-y-6">
          <CollegeDetails
            formData={formData}
            handleChange={handleChange}
          />

          <StudentDetails
            formData={formData}
            handleChange={handleChange}
          />

          <FileUpload setFile={setFile} />

          <SubmitButton />

          {message && (
            <p className="text-green-600 text-center font-medium">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default CollegeRegistration;
