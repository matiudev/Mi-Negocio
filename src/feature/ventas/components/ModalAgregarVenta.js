import { Package, X, User, Hash, Calendar } from "lucide-react-native";
import {
  View,
  TouchableOpacity,
  Text,
  TextInput,
  ActivityIndicator,
  Platform,
  Modal,
} from "react-native";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTheme } from "@/theme/useTheme";
import { Campo } from "@/components/ui/CamposFormulario";
import { useVentasStore } from "@/feature/ventas/useVentasStore";
import { useClientesStore } from "@/feature/clientes/useClientesStore";
import { useProductosStore } from "@/feature/productos/useProductosStore";
import { ModalSelectorClientes } from "@/feature/clientes";
import { ModalSelectorProductos } from "@/feature/productos";

// ── Fila de selección (toca para abrir dropdown) ──────────────────────────────
const FilaSelector = ({ label, Icon, valor, placeholder, onPress, colors }) => (
  <Campo label={label} Icon={Icon} colors={colors}>
    <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
      <Text
        style={{
          fontSize: 15,
          color: valor ? colors.text : colors.textPlaceHolder,
          paddingVertical: 2,
        }}
      >
        {valor || placeholder}
      </Text>
    </TouchableOpacity>
  </Campo>
);

// ── Modal principal ───────────────────────────────────────────────────────────
const ModalAgregarVenta = ({
  onClose,
  // Props para modo agregar (gestionados externamente por el padre)
  onAbrirModalClientes,
  onAbrirModalProductos,
  clienteSeleccionado: clienteExterno,
  productoSeleccionado: productoExterno,
  // Prop para modo edición
  ventaInicial = null,
}) => {
  const { colors } = useTheme();
  const modoEdicion = ventaInicial !== null;

  // En modo edición los selectores se gestionan internamente
  const getClienteById = useClientesStore((state) => state.getClienteById);
  const getProductoById = useProductosStore((state) => state.getProductoById);

  const [clienteInterno, setClienteInterno] = useState(
    modoEdicion ? (getClienteById(ventaInicial.id_cliente) ?? null) : null
  );
  const [productoInterno, setProductoInterno] = useState(
    modoEdicion ? (getProductoById(ventaInicial.id_producto) ?? null) : null
  );
  const [modalClientesVisible, setModalClientesVisible] = useState(false);
  const [modalProductosVisible, setModalProductosVisible] = useState(false);

  const clienteActivo = modoEdicion ? clienteInterno : clienteExterno;
  const productoActivo = modoEdicion ? productoInterno : productoExterno;

  const handleAbrirClientes = modoEdicion
    ? () => setModalClientesVisible(true)
    : onAbrirModalClientes;
  const handleAbrirProductos = modoEdicion
    ? () => setModalProductosVisible(true)
    : onAbrirModalProductos;

  const [cantidad, setCantidad] = useState(
    modoEdicion ? ventaInicial.cantidad.toString() : ""
  );
  const [fecha, setFecha] = useState(
    modoEdicion ? new Date(ventaInicial.fecha) : new Date()
  );
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const monto =
    productoActivo && cantidad
      ? parseFloat(productoActivo.precio) * parseFloat(cantidad) || 0
      : null;

  const handleGuardar = () => {
    if (!clienteActivo || !productoActivo || !cantidad.trim()) return;

    setLoading(true);

    if (modoEdicion) {
      useVentasStore.getState().editVenta(ventaInicial.id, {
        id_cliente: clienteActivo.id,
        id_producto: productoActivo.id,
        cantidad: parseFloat(cantidad),
        fecha: fecha.toISOString(),
        monto: parseFloat(productoActivo.precio) * parseFloat(cantidad),
      });
    } else {
      const venta = {
        id: Date.now().toString(),
        id_cliente: clienteActivo.id,
        id_producto: productoActivo.id,
        fecha: fecha.toISOString(),
        monto: monto,
        cantidad: parseFloat(cantidad),
        pagado: false,
      };
      useVentasStore.getState().addVenta(venta);
    }
    onClose();
  };

  const formularioValido =
    clienteActivo && productoActivo && cantidad.trim() !== "";

  return (
    <View
      className="flex-1 justify-end"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
    >
      <TouchableOpacity className="flex-1" onPress={onClose} />

      {/* ── Contenido del modal ── */}
      <View
        className="rounded-t-[20px] p-5"
        style={{ backgroundColor: colors.background }}
      >
        {/* Pill */}
        <View
          className="w-10 h-1 rounded-full self-center mb-4 opacity-30"
          style={{ backgroundColor: colors.text }}
        />

        {/* Header */}
        <View className="flex-row justify-between items-center mb-5">
          <Text
            className="text-xl font-semibold"
            style={{ color: colors.text }}
          >
            {modoEdicion ? "Editar Venta" : "Nueva Venta"}
          </Text>
          <TouchableOpacity onPress={onClose}>
            <X color={colors.text} size={22} />
          </TouchableOpacity>
        </View>

        {/* Cliente */}
        <FilaSelector
          label="Cliente"
          Icon={User}
          valor={clienteActivo?.nombre}
          placeholder="Seleccionar cliente"
          onPress={handleAbrirClientes}
          colors={colors}
        />

        {/* Producto */}
        <FilaSelector
          label="Producto"
          Icon={Package}
          valor={productoActivo?.nombre}
          placeholder="Seleccionar producto"
          onPress={handleAbrirProductos}
          colors={colors}
        />

        {/* Cantidad */}
        <Campo label="Cantidad" Icon={Hash} colors={colors}>
          <TextInput
            className="flex-1 text-base w-full"
            style={{ color: colors.text }}
            placeholder="0"
            placeholderTextColor={colors.textPlaceHolder}
            keyboardType="numeric"
            value={cantidad}
            onChangeText={(v) => setCantidad(v.replace(/[^0-9.]/g, ""))}
          />
        </Campo>

        {/* Fecha */}
        <FilaSelector
          label="Fecha"
          Icon={Calendar}
          valor={fecha.toLocaleDateString("es-CL")}
          placeholder="Seleccionar fecha"
          onPress={() => setShowDatePicker(true)}
          colors={colors}
        />
        {showDatePicker && (
          <DateTimePicker
            value={fecha}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            onChange={(_, date) => {
              setShowDatePicker(Platform.OS === "ios");
              if (date) setFecha(date);
            }}
          />
        )}

        {/* Monto calculado */}
        {monto !== null && (
          <View className="flex-row justify-between py-3 px-1 mt-1">
            <Text className="text-sm" style={{ color: colors.textPlaceHolder }}>
              Total
            </Text>
            <Text
              className="text-base font-bold"
              style={{ color: colors.text }}
            >
              ${monto.toLocaleString("es-CL")}
            </Text>
          </View>
        )}

        {/* Botón Guardar */}
        <TouchableOpacity
          onPress={handleGuardar}
          disabled={loading || !formularioValido}
          className="rounded-2xl p-4 items-center mt-2 mb-5"
          style={{
            backgroundColor: formularioValido
              ? colors.button_accent
              : colors.button_accent + "66",
          }}
        >
          {loading ? (
            <ActivityIndicator color={colors.button_icon} />
          ) : (
            <Text className="text-white font-semibold text-base">Guardar</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Selectores internos (solo modo edición) */}
      {modoEdicion && (
        <>
          <ModalSelectorClientes
            visible={modalClientesVisible}
            onClose={() => setModalClientesVisible(false)}
            onSelect={(item) => {
              setClienteInterno(item);
              setModalClientesVisible(false);
            }}
            colors={colors}
          />
          <ModalSelectorProductos
            visible={modalProductosVisible}
            onClose={() => setModalProductosVisible(false)}
            onSelect={(item) => {
              setProductoInterno(item);
              setModalProductosVisible(false);
            }}
            colors={colors}
          />
        </>
      )}
    </View>
  );
};

export default ModalAgregarVenta;
