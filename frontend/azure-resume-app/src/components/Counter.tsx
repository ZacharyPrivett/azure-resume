"use client"

import React, { useEffect, useState } from 'react'
import { VisitCount } from '@/data/types'

const Counter: React.FC = () => {
  // Try to load previous count from localStorage, otherwise null
  const [count, setCount] = useState<VisitCount | null>(() => {
    if (typeof window !== "undefined") {
      const prev = localStorage.getItem("resumeCounter");
      if (prev !== null) {
        return { count: Number(prev) } as VisitCount;
      }
    }
    return null;
  });

  useEffect(() => {
    fetch('https://getresumewebappvisitcount.azurewebsites.net/api/GetResumeCounter?')
      .then((res) => res.json())
      .then((data) => {
        setCount(data);
        if (typeof window !== "undefined") {
          localStorage.setItem("resumeCounter", String(data.count));
        }
      })
      .catch((err) => {
        console.log('Fetch error:', err);
      });
  }, []);

  return (
    <div>
      <h1>Visitor Count: {count ? count.count : "N/A"}</h1>
    </div>
  )
}

export default Counter