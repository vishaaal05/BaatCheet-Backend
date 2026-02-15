export function errorMiddleware(err: any, req: any, res: any, next: any) {
  console.error("❌", err.message);

  res.status(400).json({
    message: err.message || "Something went wrong",
  });
}
 