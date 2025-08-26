import Chatbot from "../components/Chatbot";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",     
        minHeight: "100vh",      
        padding: "1rem",
      }}
    >
      <Chatbot />
    </div>
  );
}
