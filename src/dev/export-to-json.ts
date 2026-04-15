const exportStoreToJson = (data: any) => {
    // 1. Convertimos el objeto a una cadena JSON con indentación para que sea legible
    const dataStr = JSON.stringify(data, null, 4);
    
    // 2. Creamos un Blob (Binary Large Object) con el contenido
    const blob = new Blob([dataStr], { type: "application/json" });
    
    // 3. Creamos un link temporal de descarga
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    
    link.href = url;
    link.download = "backup_store.json"; // Nombre del archivo
    
    // 4. Simulamos el click y limpiamos
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export default exportStoreToJson