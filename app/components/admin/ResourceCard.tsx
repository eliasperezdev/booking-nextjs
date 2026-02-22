import { graphql } from "@/gql";
export default function ResourceCard({ resource }: { resource: any }) { 
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-0.5 rounded-full">
          Cap: {resource.capacity}p
        </span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-1">{resource.name}</h3>
      <p className="text-sm text-gray-500 line-clamp-2">
        {resource.description || "Sin descripción disponible."}
      </p>

      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end gap-2">
        <button className="text-sm text-gray-500 hover:text-blue-600 font-medium">Editar</button>
      </div>
    </div>
  );
}