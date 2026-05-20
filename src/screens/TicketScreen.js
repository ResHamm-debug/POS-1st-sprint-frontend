import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { colors, shadows } from '../theme/colors';
import { Feather } from '@expo/vector-icons';

export default function TicketScreen() {
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, rejected, success

  const simulatePayment = () => {
    // Simulamos un fallo primero para cumplir el requerimiento de la alerta roja
    if (paymentStatus === 'idle') {
      setPaymentStatus('rejected');
    } else {
      setPaymentStatus('success');
    }
  };

  const resetPayment = () => setPaymentStatus('idle');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cobro de Mesa 4</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Alerta de Pago Rechazado */}
        {paymentStatus === 'rejected' && (
          <View style={styles.alertDanger}>
            <Feather name="alert-circle" size={24} color={colors.danger} />
            <View style={styles.alertTextContainer}>
              <Text style={styles.alertTitle}>Pago Rechazado</Text>
              <Text style={styles.alertDesc}>La tarjeta fue denegada por el banco. Por favor, solicite otro método de pago al cliente.</Text>
            </View>
            <TouchableOpacity onPress={resetPayment}>
              <Feather name="x" size={20} color={colors.danger} />
            </TouchableOpacity>
          </View>
        )}

        {/* Alerta de Pago Exitoso */}
        {paymentStatus === 'success' && (
          <View style={styles.alertSuccess}>
            <Feather name="check-circle" size={24} color={colors.success} />
            <View style={styles.alertTextContainer}>
              <Text style={styles.alertTitleSuccess}>Pago Confirmado</Text>
              <Text style={styles.alertDescSuccess}>La transacción se ha completado exitosamente.</Text>
            </View>
          </View>
        )}

        {/* Ticket Digital estilo Neomórfico/Tarjeta Oscura */}
        <View style={styles.ticketContainer}>
          <Text style={styles.ticketHeader}>NEXUS POS</Text>
          <Text style={styles.ticketSubheader}>Ticket #4920</Text>
          <Text style={styles.ticketDate}>30 Abril 2026 - 18:35</Text>
          
          <View style={styles.divider} />

          <View style={styles.ticketItem}>
            <Text style={styles.ticketItemQty}>1x</Text>
            <Text style={styles.ticketItemName}>Hamburguesa Premium</Text>
            <Text style={styles.ticketItemPrice}>$14.99</Text>
          </View>
          <View style={styles.ticketItem}>
            <Text style={styles.ticketItemQty}>2x</Text>
            <Text style={styles.ticketItemName}>Cóctel Mojito</Text>
            <Text style={styles.ticketItemPrice}>$16.00</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.ticketSummaryRow}>
            <Text style={styles.ticketSummaryLabel}>Subtotal</Text>
            <Text style={styles.ticketSummaryValue}>$30.99</Text>
          </View>
          <View style={styles.ticketSummaryRow}>
            <Text style={styles.ticketSummaryLabel}>Impuestos (16%)</Text>
            <Text style={styles.ticketSummaryValue}>$4.96</Text>
          </View>
          <View style={styles.ticketSummaryRow}>
            <Text style={styles.ticketSummaryLabel}>Propina sugerida (10%)</Text>
            <Text style={styles.ticketSummaryValue}>$3.10</Text>
          </View>

          <View style={[styles.divider, styles.thickDivider]} />

          <View style={styles.ticketTotalRow}>
            <Text style={styles.ticketTotalLabel}>TOTAL</Text>
            <Text style={styles.ticketTotalValue}>$39.05</Text>
          </View>
        </View>

      </ScrollView>

      {/* Acciones Inferiores */}
      <View style={styles.bottomActions}>
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, styles.btnSecondary]}>
            <Feather name="file-text" size={20} color={colors.text} />
            <Text style={styles.btnSecondaryText}>Generar Cuenta</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.btnSecondary]}>
            <Feather name="printer" size={20} color={colors.text} />
            <Text style={styles.btnSecondaryText}>Imprimir</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={simulatePayment}>
          <Feather name={paymentStatus === 'idle' ? "credit-card" : "refresh-cw"} size={20} color="#FFF" />
          <Text style={styles.primaryBtnText}>
            {paymentStatus === 'idle' ? 'Confirmar Pago' : 'Reintentar Pago'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTitle: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  
  scrollContent: { padding: 20, paddingBottom: 40 },
  
  alertDanger: { flexDirection: 'row', backgroundColor: colors.dangerBackground, padding: 16, borderRadius: 12, marginBottom: 20, alignItems: 'flex-start', borderWidth: 1, borderColor: colors.danger },
  alertSuccess: { flexDirection: 'row', backgroundColor: colors.successBackground, padding: 16, borderRadius: 12, marginBottom: 20, alignItems: 'flex-start', borderWidth: 1, borderColor: colors.success },
  alertTextContainer: { flex: 1, marginLeft: 12 },
  alertTitle: { color: colors.danger, fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  alertDesc: { color: '#FCA5A5', fontSize: 13, lineHeight: 18 },
  alertTitleSuccess: { color: colors.success, fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  alertDescSuccess: { color: '#6EE7B7', fontSize: 13, lineHeight: 18 },

  ticketContainer: { backgroundColor: colors.surface, borderRadius: 16, padding: 24, ...shadows.soft, borderWidth: 1, borderColor: colors.border },
  ticketHeader: { color: colors.text, fontSize: 24, fontWeight: '900', textAlign: 'center', letterSpacing: 2 },
  ticketSubheader: { color: colors.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 4 },
  ticketDate: { color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 4, marginBottom: 20 },
  
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 16 },
  thickDivider: { height: 2, backgroundColor: colors.textMuted, marginVertical: 16 },
  
  ticketItem: { flexDirection: 'row', marginBottom: 12 },
  ticketItemQty: { color: colors.accent, fontWeight: 'bold', width: 30 },
  ticketItemName: { color: colors.text, flex: 1 },
  ticketItemPrice: { color: colors.text, fontWeight: '600' },
  
  ticketSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  ticketSummaryLabel: { color: colors.textSecondary },
  ticketSummaryValue: { color: colors.text },
  
  ticketTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ticketTotalLabel: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  ticketTotalValue: { color: colors.accent, fontSize: 28, fontWeight: '900' },

  bottomActions: { backgroundColor: colors.surface, padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24, ...shadows.soft, borderTopWidth: 1, borderTopColor: colors.border },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  actionBtn: { flex: 0.48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 12 },
  btnSecondary: { backgroundColor: colors.surfaceHighlight, borderWidth: 1, borderColor: colors.border },
  btnSecondaryText: { color: colors.text, marginLeft: 8, fontWeight: '600' },
  
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent, padding: 20, borderRadius: 16, ...shadows.neon },
  primaryBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
});
