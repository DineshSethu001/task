const StudentDetails = ({ formData, handleChange }) => {
  return (
    <div>
      <h3 className="text-lg font-bold text-[#434E78] mb-3">Student Details</h3>

      <div className="flex flex-col gap-3">
        <input
          type="number"
          name="totalStudents"
          value={formData.totalStudents}
          placeholder="Total Final Year Student Count"
          className="input"
          onChange={handleChange}
        />

        <textarea
          name="departmentCounts"
          value={formData.departmentCounts}
          placeholder="Department-wise Student Count"
          rows="4"
          className="input resize-none"
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default StudentDetails;
