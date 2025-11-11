<%
Dim method
method = Request.ServerVariables("REQUEST_METHOD")

If method = "POST" Then
    Response.Write("This content was requested using the POST method.<br><br>")
ElseIf method = "GET" Then
    Response.Write("This content was requested using the GET method.<br><br>")
Else
    Response.Write("Unsupported request method: " & method & "<br><br>")
End If

Response.Write("Requested at: " & Now())
%>