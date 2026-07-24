const API_BASE = "https://aponit.online/api";

export interface Certificate {
  id: number;
  registration_no: string;
  serial_no: string;
  roll_no: string;
  student_name: string;
  father_name: string;
  mother_name: string;
  course_name: string;
  institute_name: string;
  institute_code: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  grade: string;
  status: "Valid" | "Revoked";
  photo?: string;
}


export async function verifyCertificate(search: string) {
  const response = await fetch(`${API_BASE}/certificate/verify.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      registration_no: search.trim(),
    }),
  });

  return await response.json();
}