import React, { useState } from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import {Menu} from "react-native-paper";
import { useColorScheme } from "react-native";

export function HamburgerMenu() {
    const [visible, setVisible] = useState(false);
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    return (
        <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
            <TouchableOpacity onPress={openMenu} style={styles.menuButton}>
                <View style={[styles.hamburger, { }]}>
                    <View style={[styles.line, { backgroundColor: isDarkMode ? '#fff' : '#000' }]} />
                    <View style={[styles.line, { backgroundColor: isDarkMode ? '#fff' : '#000' }]} />
                    <View style={[styles.line, { backgroundColor: isDarkMode ? '#fff' : '#000' }]} />
                </View>
            </TouchableOpacity>
        }
        >
            <Menu.Item onPress={() => { closeMenu(); alert('Profile'); }} title="Profile" />
            <Menu.Item onPress={() => { closeMenu(); alert('Settings'); }} title="Settings" />
            <Menu.Item onPress={() => { closeMenu(); alert('About'); }} title="About" />
        </Menu>
    );
}

const styles = StyleSheet.create({
    menuButton: {
        padding: 10,
    },
    hamburger: {
        width: 30,
        justifyContent: 'space-between',
        height: 20,
    },
    line: {
        height: 3,
        borderRadius: 1.5,
    },
});