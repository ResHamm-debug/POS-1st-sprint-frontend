import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors, shadows } from '../theme/colors';
import { Feather } from '@expo/vector-icons';

// Mock Data de Comandas Activas
const activeOrders = [
  {
    id: 'K-102',
    table: 'Mesa 4',
    time: '18:32',
    status: 'pending', // pending, cooking, ready
    items: [
      { name: '1x Hamburguesa Premium', notes: 'Sin cebolla, extra tocino' },
      { name: '2x Tacos Al Pastor', notes: 'Salsa roja aparte' }
    ]
  },
  {
    id: 'K-103',
    table: 'Barra 2',
    time: '18:25',
    status: 'cooking',
    items: [
      { name: '1x Pizza Margarita', notes: 'Bien quemadita de los bordes' },
      { name: '1x Cerveza Artesanal', notes: '' }
    ]
  },
  {
    id: 'K-104',
    table: 'Mesa 1',
    time: '18:38',
    status: 'pending',
    items: [
      { name: '3x Cóctel Mojito', notes: 'Sin hielo' }
    ]
  }
];

export default function KitchenScreen() {
  const renderTicket = (order) => {
    const isCooking = order.status === 'cooking';

    return (
      <View key={order.id} style={[styles.ticketCard, isCooking && styles.ticketCooking]}>
        <View style={[styles.ticketHeader, isCooking && styles.ticketHeaderCooking]}>
          <Text style={styles.tableText}>{order.table}</Text>
          <View style={styles.timeBadge}>
            <Feather name="clock" size={16} color={isCooking ? '#000' : colors.text} />
            <Text style={[styles.timeText, isCooking && {color: '#000'}]}>{order.time}</Text>
          </View>
        </View>

        <View style={styles.ticketBody}>
          {order.items.map((item, idx) => (
            <View key={idx} style={styles.foodItemContainer}>
              <Text style={styles.foodItemName}>• {item.name}</Text>
              {item.notes ? (
                <View style={styles.noteContainer}>
                  <Text style={styles.noteText}>NOTA: {item.notes}</Text>
                </View>
              ) : null}
            </View>
          ))}
        </View>

        <View style={styles.ticketFooter}>
          <TouchableOpacity style={[
            styles.actionButton, 
            isCooking ? styles.btnReady : styles.btnStart
          ]}>
            <Text style={[
              styles.actionButtonText, 
              isCooking ? {color: '#FFF'} : {color: '#000'}
            ]}>
              {isCooking ? 'MARCAR LISTO' : 'EMPEZAR A PREPARAR'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Pantalla de Cocina</Text>
          <Text style={styles.headerSubtitle}>3 Pedidos Activos</Text>
        </View>
        <TouchableOpacity style={styles.syncButton}>
          <Feather name="refresh-cw" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {activeOrders.map(renderTicket)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTitle: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: colors.accent, fontSize: 16, fontWeight: '600', marginTop: 4 },
  syncButton: { padding: 12, backgroundColor: colors.surfaceHighlight, borderRadius: 12 },

  scrollContent: { padding: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },

  ticketCard: { width: '100%', backgroundColor: colors.surface, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border, ...shadows.soft, overflow: 'hidden' },
  ticketCooking: { borderColor: colors.warning, borderWidth: 2 },
  
  ticketHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.surfaceHighlight, padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  ticketHeaderCooking: { backgroundColor: colors.warning },
  
  tableText: { color: colors.text, fontSize: 22, fontWeight: '900' },
  timeBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  timeText: { color: colors.text, fontSize: 18, fontWeight: 'bold', marginLeft: 8 },

  ticketBody: { padding: 16 },
  foodItemContainer: { marginBottom: 16 },
  foodItemName: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 6 },
  
  noteContainer: { backgroundColor: colors.warningBackground, padding: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: colors.warning },
  noteText: { color: colors.warning, fontSize: 18, fontWeight: 'bold', fontStyle: 'italic', letterSpacing: 0.5 },

  ticketFooter: { padding: 16, paddingTop: 4 },
  actionButton: { padding: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnStart: { backgroundColor: colors.warning },
  btnReady: { backgroundColor: colors.success },
  actionButtonText: { fontSize: 18, fontWeight: '900', letterSpacing: 1 },
});
