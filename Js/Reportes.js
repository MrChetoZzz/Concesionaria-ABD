document.addEventListener("DOMContentLoaded",()=>{
    fetch(`../Php/Reportes/ObtenerReportesVehiculosVendidos.php`)
    .then(Response=>Response.json())
    .then(datos=>{
        let SumarTotal = 0;
        datos.forEach(element => {
            document.getElementById("Tabla-Reporte-Vehiculos-Vendidos").innerHTML += `<tr>     <td>${element.Marca}</td>   <td>${element.Modelo}</td> <td>${element.unidades}</td>  <td>${formatCurrency(parseInt(element.total))}</td></tr>`
            SumarTotal += parseInt(element.total);
        });
        document.getElementById("Tabla-Reporte-Vehiculos-Vendidos").innerHTML += `<tr>     <th>Total</th>   <td></td> <td></td>  <td>${formatCurrency(SumarTotal)}</td></tr>`
    })
    .catch(ex=>{console.log(ex)});
});



function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}