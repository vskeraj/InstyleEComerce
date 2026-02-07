"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getCategories } from "@/api/categories";
import { useEffect, useState } from "react";

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [categories, setCategories] = useState<
    { name: string; slug: string }[]
  >([]);

  useEffect(() => {
    getCategories().then((data) => {
      setCategories([{ name: "All", slug: "all" }, ...data]);
    });
  }, []);

  const selectedCategory = searchParams.get("category") || "all";

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div className="flex flex-wrap gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm justify-between px-10">
      {categories.map((category) => (
        <div
          className={`flex items-center justify-center cursor-pointer px-2 py-1 rounded-md ${
            category.slug === selectedCategory ? "bg-white" : "text-gray-500"
          }`}
          key={category.slug}
          onClick={() => handleChange(category.slug)}
        >
          {category.name}
        </div>
      ))}
    </div>
  );
};

export default Categories;
