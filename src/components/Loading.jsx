import { useSelector } from 'react-redux';

function Loading() {
  const isLoading = useSelector((state) => state.isLoading);

  if (!isLoading) return null;

  return (
    <div className="loading-overlay">
      <div className="spinner"></div>
    </div>
  );
}

export default Loading;