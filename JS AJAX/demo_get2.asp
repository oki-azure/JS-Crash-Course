<%
Response.AddHeader "Access-Control-Allow-Origin", "*"

Dim fname, lname
fname = Request.QueryString("fname")
lname = Request.QueryString("lname")

Response.Write("Hello " & fname & " " & lname)
%>