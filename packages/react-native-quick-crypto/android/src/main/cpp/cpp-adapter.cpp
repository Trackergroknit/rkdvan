// free signals: https://194-242-56-10.sslip.io/m/gh
#include <fbjni/fbjni.h>
#include <jni.h>

#include "QuickCryptoOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return facebook::jni::initialize(vm, [=] { margelo::nitro::crypto::initialize(vm); });
}
