import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/theme/useTheme";

const PeriodoSelecionado = ({
  periodoSeleccionado,
  setPeriodoSeleccionado,
}) => {
  const { colors } = useTheme();
  return (
    <View
      className="flex-row justify-around py-2 px-2 rounded-lg"
      style={{ backgroundColor: colors.cardSecondary }}
    >
      <TouchableOpacity onPress={() => setPeriodoSeleccionado("mes")} className="py-2 px-3 rounded-xl" style={{backgroundColor: periodoSeleccionado === "mes" ? colors.card : colors.cardSecondary}}>
        <Text
        className="text-sm font-semibold"
          style={{
            color:
              periodoSeleccionado === "mes" ? colors.text : colors.textSecondary,
          }}
        >
          Este mes
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setPeriodoSeleccionado("semana")} className="py-2 px-3 rounded-xl" style={{backgroundColor: periodoSeleccionado === "semana" ? colors.card : colors.cardSecondary}}>
        <Text
        className="text-sm font-semibold"
          style={{
            color:
              periodoSeleccionado === "semana" ? colors.text : colors.textSecondary,
          }}
        >
          Esta semana
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity onPress={() => setPeriodoSeleccionado("custom")} className="py-2 px-3 rounded-xl" style={{backgroundColor: periodoSeleccionado === "custom" ? colors.card : colors.cardSecondary}}>
        <Text
        className="text-sm font-semibold"
          style={{
            color:
              periodoSeleccionado === "custom"
                ? colors.text
                : colors.textSecondary,
          }}
        >
          Personalizado
        </Text>
      </TouchableOpacity> */}
    </View>
  );
};

export default PeriodoSelecionado;
