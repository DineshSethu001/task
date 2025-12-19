const CollegeDetails = ({ formData, handleChange }) => {
  return (
    <div className="">
      <h3 className="text-lg text-[#001F3D] font-bold mb-3">College Details:-</h3>

      <div className="flex flex-col gap-3">
        <input
          name="collegeName"
          value={formData.collegeName}
          placeholder="College Name"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          onChange={handleChange}
        />

        <input
          name="location"
          value={formData.location}
          placeholder="City, State"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          onChange={handleChange}
        />

        <input
          name="contactName"
          value={formData.contactName}
          placeholder="Contact Person Name"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Contact Email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          onChange={handleChange}
        />

        <input
          name="phone"
          value={formData.phone}
          placeholder="Contact Phone Number"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default CollegeDetails;
