import Swal from "sweetalert2";

export function showSubmissionAlert({ success, message, successTitle, errorTitle }: { success: boolean; message: string; successTitle: string; errorTitle: string }) {
  return Swal.fire({
    icon: success ? "success" : "error",
    title: success ? successTitle : errorTitle,
    text: message,
    confirmButtonText: "Okay",
    confirmButtonColor: "#155c43",
    background: "#ffffff",
    color: "#24332b",
  });
}
