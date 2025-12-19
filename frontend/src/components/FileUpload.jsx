const FileUpload = ({ setFile }) => {
  return (
    <div>
      <h3 className="text-lg font-medium mb-3">Upload Student Excel</h3>

      <input
        type="file"
        accept=".xls,.xlsx"
        className="block w-full text-sm text-gray-600
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0
                   file:bg-blue-600 file:text-white
                   hover:file:bg-blue-700"
        onChange={(e) => setFile(e.target.files[0])}
      />
    </div>
  );
};

export default FileUpload;
