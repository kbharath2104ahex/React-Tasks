const ErrorMessage = ({ message }) => {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg max-w-md">
        <p className="font-semibold">Error</p>
        <p className="text-sm mt-1">{message}</p>
      </div>
    </div>
  );
};

export default ErrorMessage;
