import React from "react";
import { View, Text } from "react-native";
import { estilos } from "./styleSheet/estilos"

// DESAFIO 03 - Rodape agora usa os valores recebidos via props
// Antes: os valores estavam HARDCODED dentro do componente (ignorando as props)
// Depois: usa props.autor e props.data passados pelo App.js
function Rodape(props) {
    return (
        <View style={estilos.rodape}>
            <Text style={estilos.rodAutor}>{props.autor}</Text>
            <Text style={estilos.rodAutor}>{props.data}</Text>
        </View>
    );
}

export default Rodape;