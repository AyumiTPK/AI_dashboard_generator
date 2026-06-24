"use client";

import { useState } from "react";
import { uploadCSV, getDataset } from "@/lib/api";


export default function UploadPage(){

  const [dataset, setDataset] = useState<any>(null);


  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ){

    const file = e.target.files?.[0];

    if (!file) return;


    const result = await uploadCSV(file);

    // Save uploaded dataset ID for dashboard page
    localStorage.setItem(
      "file_id",
      result.file_id
    );

    const data = await getDataset(
      result.file_id
    );

    setDataset(data);
  }


  return (
    <main>

      <h1>
        Upload your CSV
      </h1>


      <input
        type="file"
        onChange={handleUpload}
      />


      {dataset && (
        <>
          <h2>
            Dataset
          </h2>

          <pre>
            {JSON.stringify(
              dataset,
              null,
              2
            )}
          </pre>
        </>
      )}

    </main>
  )
}