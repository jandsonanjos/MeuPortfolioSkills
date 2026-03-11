// Card.jsx
export default function Card({ title, description }) {
  return (
    <div className="shadow-lg p-6 rounded-xl transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2">{description}</p>
    </div>
  );
}